package reporter

import (
	"encoding/csv"
	"encoding/json"
	"fmt"
	"html/template"
	"os"
	"time"
)

type Report struct {
	Title       string      `json:"title"`
	GeneratedAt time.Time   `json:"generated_at"`
	Summary     Summary     `json:"summary"`
	Findings    []Finding   `json:"findings"`
}

type Summary struct {
	Total    int `json:"total"`
	Critical int `json:"critical"`
	High     int `json:"high"`
	Medium   int `json:"medium"`
	Low      int `json:"low"`
	Passed   int `json:"passed"`
}

type Finding struct {
	ID          string    `json:"id"`
	Title       string    `json:"title"`
	Severity    string    `json:"severity"`
	Description string    `json:"description"`
	Resource    string    `json:"resource"`
	Status      string    `json:"status"`
	Timestamp   time.Time `json:"timestamp"`
}

func (r *Report) ExportJSON(filename string) error {
	data, err := json.MarshalIndent(r, "", "  ")
	if err != nil {
		return err
	}
	return os.WriteFile(filename, data, 0644)
}

func (r *Report) ExportCSV(filename string) error {
	file, err := os.Create(filename)
	if err != nil {
		return err
	}
	defer file.Close()

	writer := csv.NewWriter(file)
	defer writer.Flush()

	// Write header
	header := []string{"ID", "Title", "Severity", "Description", "Resource", "Status", "Timestamp"}
	if err := writer.Write(header); err != nil {
		return err
	}

	// Write findings
	for _, f := range r.Findings {
		record := []string{
			f.ID,
			f.Title,
			f.Severity,
			f.Description,
			f.Resource,
			f.Status,
			f.Timestamp.Format(time.RFC3339),
		}
		if err := writer.Write(record); err != nil {
			return err
		}
	}

	return nil
}

func (r *Report) ExportHTML(filename string) error {
	tmpl := `<!DOCTYPE html>
<html>
<head>
    <title>{{.Title}}</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 40px; }
        h1 { color: #333; }
        .summary { background: #f5f5f5; padding: 20px; border-radius: 5px; margin: 20px 0; }
        .critical { color: #d32f2f; }
        .high { color: #f57c00; }
        .medium { color: #fbc02d; }
        .low { color: #388e3c; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th, td { padding: 12px; text-align: left; border-bottom: 1px solid #ddd; }
        th { background-color: #333; color: white; }
    </style>
</head>
<body>
    <h1>{{.Title}}</h1>
    <p>Generated: {{.GeneratedAt.Format "2006-01-02 15:04:05"}}</p>

    <div class="summary">
        <h2>Summary</h2>
        <p>Total Findings: {{.Summary.Total}}</p>
        <p><span class="critical">Critical: {{.Summary.Critical}}</span></p>
        <p><span class="high">High: {{.Summary.High}}</span></p>
        <p><span class="medium">Medium: {{.Summary.Medium}}</span></p>
        <p><span class="low">Low: {{.Summary.Low}}</span></p>
        <p>Passed: {{.Summary.Passed}}</p>
    </div>

    <h2>Findings</h2>
    <table>
        <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Severity</th>
            <th>Resource</th>
            <th>Status</th>
        </tr>
        {{range .Findings}}
        <tr>
            <td>{{.ID}}</td>
            <td>{{.Title}}</td>
            <td class="{{.Severity}}">{{.Severity}}</td>
            <td>{{.Resource}}</td>
            <td>{{.Status}}</td>
        </tr>
        {{end}}
    </table>
</body>
</html>`

	t, err := template.New("report").Parse(tmpl)
	if err != nil {
		return err
	}

	file, err := os.Create(filename)
	if err != nil {
		return err
	}
	defer file.Close()

	return t.Execute(file, r)
}

func (r *Report) Print() {
	fmt.Printf("\n=== %s ===\n", r.Title)
	fmt.Printf("Generated: %s\n\n", r.GeneratedAt.Format("2006-01-02 15:04:05"))
	fmt.Printf("Summary:\n")
	fmt.Printf("  Total: %d\n", r.Summary.Total)
	fmt.Printf("  Critical: %d\n", r.Summary.Critical)
	fmt.Printf("  High: %d\n", r.Summary.High)
	fmt.Printf("  Medium: %d\n", r.Summary.Medium)
	fmt.Printf("  Low: %d\n", r.Summary.Low)
	fmt.Printf("  Passed: %d\n\n", r.Summary.Passed)
}
