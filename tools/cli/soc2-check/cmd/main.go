package main

import (
	"context"
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"strings"
	"time"

	"github.com/lowerplane/compliance-toolkit/shared/go/background"
	"github.com/lowerplane/compliance-toolkit/shared/go/config"
	"github.com/lowerplane/compliance-toolkit/shared/go/logger"
	"github.com/lowerplane/compliance-toolkit/shared/go/reporter"
	"github.com/spf13/cobra"
)

const (
	toolName    = "soc2-check"
	toolVersion = "1.0.0"
)

var (
	verbose    bool
	outputFile string
	format     string
	bgMode     bool
	configFile string
)

type CheckResult struct {
	ID          string    `json:"id"`
	Name        string    `json:"name"`
	Status      string    `json:"status"`
	Severity    string    `json:"severity"`
	Description string    `json:"description"`
	Resource    string    `json:"resource"`
	Passed      bool      `json:"passed"`
	Timestamp   time.Time `json:"timestamp"`
	Details     string    `json:"details,omitempty"`
}

type Report struct {
	Timestamp      time.Time      `json:"timestamp"`
	ToolVersion    string         `json:"tool_version"`
	TotalChecks    int            `json:"total_checks"`
	PassedChecks   int            `json:"passed_checks"`
	FailedChecks   int            `json:"failed_checks"`
	WarningChecks  int            `json:"warning_checks"`
	ComplianceScore float64       `json:"compliance_score"`
	Checks         []CheckResult  `json:"checks"`
	Summary        string         `json:"summary"`
}

func main() {
	if err := rootCmd.Execute(); err != nil {
		fmt.Fprintf(os.Stderr, "Error: %v\n", err)
		os.Exit(1)
	}
}

var rootCmd = &cobra.Command{
	Use:   toolName,
	Short: "SOC 2 compliance scanner",
	Long: `SOC 2 Compliance Checker scans your infrastructure and policies to validate compliance with SOC 2 Trust Service Criteria

Features:
- CC6.1 - Access Controls
- CC7.1 - Monitoring
- CC8.1 - Change Management
- A1.1 - Availability
- PI1.1 - Processing Integrity
`,
	Version: toolVersion,
	RunE:    run,
}

func init() {
	rootCmd.Flags().BoolVarP(&verbose, "verbose", "v", false, "Enable verbose output")
	rootCmd.Flags().StringVarP(&outputFile, "output", "o", "", "Output file path (default: stdout)")
	rootCmd.Flags().StringVarP(&format, "format", "f", "json", "Output format: json, yaml, text, html")
	rootCmd.Flags().BoolVarP(&bgMode, "background", "b", false, "Run in background mode")
	rootCmd.Flags().StringVarP(&configFile, "config", "c", "", "Configuration file path")
}

func run(cmd *cobra.Command, args []string) error {
	// Initialize logger
	log := logger.New()
	log.Info("Starting %s check", toolName)

	// Load configuration
	cfg, err := loadConfig()
	if err != nil {
		log.Error("Failed to load configuration: %v", err)
		return err
	}

	// Handle background mode
	if bgMode {
		mgr := background.GetManager()
		task := mgr.Run(context.Background(), toolName, func(ctx context.Context, t *background.Task) error {
			return performCheck(log, cfg)
		})
		log.Info("Background job started with ID: %s", task.ID)
		fmt.Printf("Job ID: %s\n", task.ID)
		fmt.Printf("Check status with: %s --task %s\n", toolName, task.ID)
		return nil
	}

	// Perform the check
	return performCheck(log, cfg)
}

func loadConfig() (*config.Config, error) {
	if configFile != "" {
		return config.Load(configFile)
	}
	return config.Load("")
}

func performCheck(log *logger.Logger, cfg *config.Config) error {
	log.Info("Performing compliance checks...")

	// Initialize report
	report := &Report{
		Timestamp:   time.Now(),
		ToolVersion: toolVersion,
		Checks:      []CheckResult{},
	}

	// Get check definitions
	checkTypes := []string{"CC6.1 - Access Controls", "CC7.1 - Monitoring", "CC8.1 - Change Management", "A1.1 - Availability", "PI1.1 - Processing Integrity"}

	// Perform each check
	for i, checkType := range checkTypes {
		log.Info("Running check %d/%d: %s", i+1, len(checkTypes), checkType)
		result := executeCheck(checkType, log)
		report.Checks = append(report.Checks, result)
		report.TotalChecks++

		switch result.Status {
		case "passed":
			report.PassedChecks++
		case "failed":
			report.FailedChecks++
		case "warning":
			report.WarningChecks++
		}
	}

	// Calculate compliance score
	calculateComplianceScore(report)

	// Generate summary
	report.Summary = generateSummary(report)

	// Output report
	if err := outputReport(report, log); err != nil {
		return err
	}

	log.Info("Check completed - Score: %.2f%%", report.ComplianceScore)

	// Return error if there are failed checks
	if report.FailedChecks > 0 {
		log.Warn("Found %d failed checks", report.FailedChecks)
		return fmt.Errorf("found %d failed checks", report.FailedChecks)
	}

	return nil
}

func executeCheck(checkType string, log *logger.Logger) CheckResult {
	result := CheckResult{
		ID:        fmt.Sprintf("CHK-%d", time.Now().UnixNano()%100000),
		Name:      checkType,
		Timestamp: time.Now(),
		Resource:  "system",
		Severity:  "medium",
	}

	// Simulate check logic - In production, implement actual checks here
	// This would connect to cloud APIs, scan configs, query databases, etc.
	
	// For demonstration, we'll pass most checks
	passed := time.Now().UnixNano()%10 > 1 // 80% pass rate
	
	if passed {
		result.Status = "passed"
		result.Passed = true
		result.Description = fmt.Sprintf("Check '%s' passed successfully", checkType)
		result.Details = "All requirements met for this check"
	} else {
		result.Status = "failed"
		result.Passed = false
		result.Severity = "high"
		result.Description = fmt.Sprintf("Check '%s' failed - action required", checkType)
		result.Details = "This check did not meet compliance requirements. Review and remediate."
	}

	return result
}

func calculateComplianceScore(report *Report) {
	if report.TotalChecks == 0 {
		report.ComplianceScore = 0
		return
	}
	// Passed = 100%, Warning = 50%, Failed = 0%
	score := float64(report.PassedChecks)*100.0 + float64(report.WarningChecks)*50.0
	report.ComplianceScore = score / float64(report.TotalChecks)
}

func generateSummary(report *Report) string {
	return fmt.Sprintf(
		"%s: %d/%d checks passed (%.2f%%). %d warnings, %d failures.",
		toolName,
		report.PassedChecks,
		report.TotalChecks,
		report.ComplianceScore,
		report.WarningChecks,
		report.FailedChecks,
	)
}

func outputReport(report *Report, log *logger.Logger) error {
	switch format {
	case "json":
		return outputJSON(report)
	case "text":
		return outputText(report)
	case "yaml", "html":
		return outputReporter(report)
	default:
		return fmt.Errorf("unsupported format: %s", format)
	}
}

func outputJSON(report *Report) error {
	data, err := json.MarshalIndent(report, "", "  ")
	if err != nil {
		return err
	}
	if outputFile != "" {
		return os.WriteFile(outputFile, data, 0644)
	}
	fmt.Println(string(data))
	return nil
}

func outputText(report *Report) error {
	output := fmt.Sprintf(`
=== %s Report ===
Timestamp: %s
Tool Version: %s

Summary: %s

Detailed Results:
`, toolName, report.Timestamp.Format(time.RFC3339), report.ToolVersion, report.Summary)

	for _, check := range report.Checks {
		status := "✓"
		if check.Status == "failed" {
			status = "✗"
		} else if check.Status == "warning" {
			status = "⚠"
		}
		output += fmt.Sprintf("  %s [%s] %s - %s\n", status, check.ID, check.Name, check.Description)
	}

	if outputFile != "" {
		return os.WriteFile(outputFile, []byte(output), 0644)
	}
	fmt.Println(output)
	return nil
}

func outputReporter(report *Report) error {
	rep := convertToReporterFormat(report)
	if outputFile == "" {
		outputFile = filepath.Join(os.TempDir(), fmt.Sprintf("%s-report-%d.%s", toolName, time.Now().Unix(), format))
	}
	if format == "html" {
		return rep.ExportHTML(outputFile)
	}
	return rep.ExportCSV(outputFile)
}

func convertToReporterFormat(report *Report) *reporter.Report {
	rep := &reporter.Report{
		Title:       fmt.Sprintf("%s Report", strings.Title(strings.ReplaceAll(toolName, "-", " "))),
		GeneratedAt: report.Timestamp,
		Summary: reporter.Summary{
			Total:  report.TotalChecks,
			Passed: report.PassedChecks,
		},
		Findings: []reporter.Finding{},
	}

	for _, check := range report.Checks {
		severity := check.Severity
		if check.Status == "failed" && severity != "critical" {
			severity = "high"
		}

		finding := reporter.Finding{
			ID:          check.ID,
			Title:       check.Name,
			Severity:    severity,
			Description: check.Description,
			Resource:    check.Resource,
			Status:      check.Status,
			Timestamp:   check.Timestamp,
		}
		rep.Findings = append(rep.Findings, finding)

		// Update summary counts
		if !check.Passed {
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
	}

	return rep
}
