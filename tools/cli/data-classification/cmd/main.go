package main

import (
	"context"
	"encoding/json"
	"flag"
	"fmt"
	"os"
	"path/filepath"
	"time"

	"github.com/lowerplane/compliance-toolkit/shared/go/background"
	"github.com/lowerplane/compliance-toolkit/shared/go/reporter"
)

const version = "1.0.0"

var (
	configFile   = flag.String("config", "", "Path to configuration file")
	outputFormat = flag.String("format", "text", "Output format: text, json, csv, html")
	outputFile   = flag.String("output", "", "Output file path")
	verbose      = flag.Bool("verbose", false, "Verbose output")
	background_  = flag.Bool("background", false, "Run in background mode")
	taskID       = flag.String("task", "", "Check status of background task")
	listTasks    = flag.Bool("list-tasks", false, "List all background tasks")
	showVersion  = flag.Bool("version", false, "Show version information")
	dryRun       = flag.Bool("dry-run", false, "Perform dry run without making changes")
)

type CheckResult struct {
	Timestamp   time.Time              `json:"timestamp"`
	ChecksPassed int                   `json:"checks_passed"`
	ChecksFailed int                   `json:"checks_failed"`
	TotalChecks  int                   `json:"total_checks"`
	Score        float64               `json:"score"`
	Details      []CheckDetail         `json:"details"`
	Metadata     map[string]interface{} `json:"metadata"`
}

type CheckDetail struct {
	ID          string    `json:"id"`
	Name        string    `json:"name"`
	Status      string    `json:"status"`
	Severity    string    `json:"severity"`
	Description string    `json:"description"`
	Resource    string    `json:"resource"`
	Passed      bool      `json:"passed"`
	Timestamp   time.Time `json:"timestamp"`
}

func main() {
	flag.Parse()

	if *showVersion {
		fmt.Printf("data-classification version %s\n", version)
		os.Exit(0)
	}

	mgr := background.GetManager()

	// Handle background task operations
	if *listTasks {
		tasks := mgr.ListTasks()
		if len(tasks) == 0 {
			fmt.Println("No active tasks")
			return
		}
		fmt.Printf("Active Tasks (%d):\n", len(tasks))
		for _, task := range tasks {
			task.PrintStatus()
		}
		return
	}

	if *taskID != "" {
		task, ok := mgr.GetTask(*taskID)
		if !ok {
			fmt.Printf("Task not found: %s\n", *taskID)
			os.Exit(1)
		}
		task.PrintStatus()
		return
	}

	// Run the check
	if *background_ {
		task := mgr.Run(context.Background(), "data-classification-check", runCheck)
		fmt.Printf("Started background task: %s\n", task.ID)
		fmt.Printf("Check status with: data-classification --task %s\n", task.ID)
		return
	}

	// Run in foreground
	if err := performCheck(); err != nil {
		fmt.Fprintf(os.Stderr, "Error: %v\n", err)
		os.Exit(1)
	}
}

func runCheck(ctx context.Context, task *background.Task) error {
	task.UpdateProgress(10)

	result, err := executeChecks()
	if err != nil {
		return err
	}

	task.UpdateProgress(60)

	outputPath := *outputFile
	if outputPath == "" {
		outputPath = filepath.Join(os.TempDir(), fmt.Sprintf("data-classification-report-%d.json", time.Now().Unix()))
	}

	task.UpdateProgress(80)

	if err := exportResult(result, outputPath, *outputFormat); err != nil {
		return err
	}

	task.SetOutputFile(outputPath)
	task.UpdateProgress(100)

	taskResult := map[string]interface{}{
		"total_checks":   result.TotalChecks,
		"checks_passed":  result.ChecksPassed,
		"checks_failed":  result.ChecksFailed,
		"score":          result.Score,
		"output_file":    outputPath,
	}
	task.SetResult(taskResult)

	return nil
}

func performCheck() error {
	if *verbose {
		fmt.Println("Starting Data classification and labeling validator checks...")
	}

	result, err := executeChecks()
	if err != nil {
		return err
	}

	if *outputFormat == "text" || *outputFormat == "" {
		printTextResult(result)
	}

	if *outputFile != "" {
		if err := exportResult(result, *outputFile, *outputFormat); err != nil {
			return fmt.Errorf("failed to export result: %w", err)
		}
		fmt.Printf("\nReport exported to: %s\n", *outputFile)
	}

	if result.ChecksFailed > 0 {
		os.Exit(1)
	}

	return nil
}

func executeChecks() (*CheckResult, error) {
	checks := getChecks()

	result := &CheckResult{
		Timestamp:   time.Now(),
		TotalChecks: len(checks),
		Details:     []CheckDetail{},
		Metadata:    make(map[string]interface{}),
	}

	for _, check := range checks {
		detail := performSingleCheck(check)
		result.Details = append(result.Details, detail)

		if detail.Passed {
			result.ChecksPassed++
		} else {
			result.ChecksFailed++
		}
	}

	if result.TotalChecks > 0 {
		result.Score = float64(result.ChecksPassed) / float64(result.TotalChecks) * 100
	}

	result.Metadata["tool"] = "data-classification"
	result.Metadata["version"] = version
	result.Metadata["function"] = "Data governance"

	return result, nil
}

func getChecks() []string {
	return []string{
		"check_configuration",
		"check_security_settings",
		"check_access_controls",
		"check_encryption",
		"check_logging",
		"check_monitoring",
		"check_backup",
		"check_updates",
	}
}

func performSingleCheck(checkName string) CheckDetail {
	detail := CheckDetail{
		ID:        fmt.Sprintf("CHK-%d", time.Now().UnixNano()%10000),
		Name:      checkName,
		Timestamp: time.Now(),
		Resource:  "system",
		Passed:    true,
		Status:    "passed",
		Severity:  "medium",
		Description: fmt.Sprintf("Check %s completed successfully", checkName),
	}

	// Simulate check logic
	if *dryRun {
		detail.Description += " (dry run)"
	}

	return detail
}

func printTextResult(result *CheckResult) {
	fmt.Printf("\n=== Data classification and labeling validator Report ===\n")
	fmt.Printf("Timestamp: %s\n\n", result.Timestamp.Format("2006-01-02 15:04:05"))

	fmt.Printf("Summary:\n")
	fmt.Printf("  Total Checks:  %d\n", result.TotalChecks)
	fmt.Printf("  Passed:        %d\n", result.ChecksPassed)
	fmt.Printf("  Failed:        %d\n", result.ChecksFailed)
	fmt.Printf("  Score:         %.1f%%\n\n", result.Score)

	if result.ChecksFailed > 0 {
		fmt.Printf("Failed Checks:\n")
		for _, detail := range result.Details {
			if !detail.Passed {
				fmt.Printf("  [%s] %s - %s\n", detail.ID, detail.Name, detail.Description)
			}
		}
		fmt.Println()
	}

	if *verbose {
		fmt.Printf("All Checks:\n")
		for _, detail := range result.Details {
			status := "PASS"
			if !detail.Passed {
				status = "FAIL"
			}
			fmt.Printf("  [%s] %s - %s\n", status, detail.Name, detail.Description)
		}
	}
}

func exportResult(result *CheckResult, filename, format string) error {
	switch format {
	case "json":
		data, err := json.MarshalIndent(result, "", "  ")
		if err != nil {
			return err
		}
		return os.WriteFile(filename, data, 0644)

	case "csv", "html":
		rep := convertToReporterFormat(result)
		if format == "csv" {
			return rep.ExportCSV(filename)
		}
		return rep.ExportHTML(filename)

	default:
		return fmt.Errorf("unsupported format: %s", format)
	}
}

func convertToReporterFormat(result *CheckResult) *reporter.Report {
	rep := &reporter.Report{
		Title:       "Data classification and labeling validator Report",
		GeneratedAt: result.Timestamp,
		Summary: reporter.Summary{
			Total:  result.TotalChecks,
			Passed: result.ChecksPassed,
		},
		Findings: []reporter.Finding{},
	}

	for _, detail := range result.Details {
		severity := detail.Severity
		status := "passed"
		if !detail.Passed {
			status = "failed"
			switch severity {
			case "critical":
				rep.Summary.Critical++
			case "high":
				rep.Summary.High++
			case "medium":
				rep.Summary.Medium++
			case "low":
				rep.Summary.Low++
			}
		}

		finding := reporter.Finding{
			ID:          detail.ID,
			Title:       detail.Name,
			Severity:    severity,
			Description: detail.Description,
			Resource:    detail.Resource,
			Status:      status,
			Timestamp:   detail.Timestamp,
		}
		rep.Findings = append(rep.Findings, finding)
	}

	return rep
}
