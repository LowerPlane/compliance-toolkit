package background

import (
	"context"
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"sync"
	"time"
)

// TaskStatus represents the current state of a background task
type TaskStatus string

const (
	StatusPending   TaskStatus = "pending"
	StatusRunning   TaskStatus = "running"
	StatusCompleted TaskStatus = "completed"
	StatusFailed    TaskStatus = "failed"
)

// Task represents a background task
type Task struct {
	ID          string                 `json:"id"`
	Name        string                 `json:"name"`
	Status      TaskStatus             `json:"status"`
	Progress    float64                `json:"progress"`
	StartTime   time.Time              `json:"start_time"`
	EndTime     *time.Time             `json:"end_time,omitempty"`
	Error       string                 `json:"error,omitempty"`
	Result      map[string]interface{} `json:"result,omitempty"`
	OutputFile  string                 `json:"output_file,omitempty"`
	mu          sync.RWMutex
}

// Manager handles background task execution
type Manager struct {
	tasks     map[string]*Task
	mu        sync.RWMutex
	storePath string
}

var defaultManager *Manager
var once sync.Once

// GetManager returns the singleton task manager instance
func GetManager() *Manager {
	once.Do(func() {
		defaultManager = &Manager{
			tasks:     make(map[string]*Task),
			storePath: filepath.Join(os.TempDir(), "lowerplane-tasks"),
		}
		os.MkdirAll(defaultManager.storePath, 0755)
		defaultManager.loadTasks()
	})
	return defaultManager
}

// NewTask creates a new background task
func (m *Manager) NewTask(name string) *Task {
	m.mu.Lock()
	defer m.mu.Unlock()

	task := &Task{
		ID:        fmt.Sprintf("%s-%d", name, time.Now().Unix()),
		Name:      name,
		Status:    StatusPending,
		Progress:  0.0,
		StartTime: time.Now(),
	}

	m.tasks[task.ID] = task
	m.saveTask(task)

	return task
}

// GetTask retrieves a task by ID
func (m *Manager) GetTask(id string) (*Task, bool) {
	m.mu.RLock()
	defer m.mu.RUnlock()
	task, ok := m.tasks[id]
	return task, ok
}

// ListTasks returns all active tasks
func (m *Manager) ListTasks() []*Task {
	m.mu.RLock()
	defer m.mu.RUnlock()

	tasks := make([]*Task, 0, len(m.tasks))
	for _, task := range m.tasks {
		tasks = append(tasks, task)
	}
	return tasks
}

// Run executes a function as a background task
func (m *Manager) Run(ctx context.Context, name string, fn func(ctx context.Context, task *Task) error) *Task {
	task := m.NewTask(name)

	go func() {
		task.SetStatus(StatusRunning)
		defer func() {
			if r := recover(); r != nil {
				task.SetError(fmt.Sprintf("panic: %v", r))
			}
			m.saveTask(task)
		}()

		if err := fn(ctx, task); err != nil {
			task.SetError(err.Error())
		} else {
			task.SetStatus(StatusCompleted)
		}
	}()

	return task
}

// UpdateProgress updates task progress (0.0 to 100.0)
func (t *Task) UpdateProgress(progress float64) {
	t.mu.Lock()
	defer t.mu.Unlock()
	t.Progress = progress
}

// SetStatus updates the task status
func (t *Task) SetStatus(status TaskStatus) {
	t.mu.Lock()
	defer t.mu.Unlock()
	t.Status = status
	if status == StatusCompleted || status == StatusFailed {
		now := time.Now()
		t.EndTime = &now
	}
}

// SetError marks the task as failed with an error message
func (t *Task) SetError(err string) {
	t.mu.Lock()
	defer t.mu.Unlock()
	t.Status = StatusFailed
	t.Error = err
	now := time.Now()
	t.EndTime = &now
}

// SetResult stores the task result
func (t *Task) SetResult(result map[string]interface{}) {
	t.mu.Lock()
	defer t.mu.Unlock()
	t.Result = result
}

// SetOutputFile sets the output file path
func (t *Task) SetOutputFile(path string) {
	t.mu.Lock()
	defer t.mu.Unlock()
	t.OutputFile = path
}

// GetProgress returns the current progress
func (t *Task) GetProgress() float64 {
	t.mu.RLock()
	defer t.mu.RUnlock()
	return t.Progress
}

// GetStatus returns the current status
func (t *Task) GetStatus() TaskStatus {
	t.mu.RLock()
	defer t.mu.RUnlock()
	return t.Status
}

// IsComplete checks if the task is completed
func (t *Task) IsComplete() bool {
	status := t.GetStatus()
	return status == StatusCompleted || status == StatusFailed
}

// Duration returns the task execution duration
func (t *Task) Duration() time.Duration {
	t.mu.RLock()
	defer t.mu.RUnlock()
	if t.EndTime != nil {
		return t.EndTime.Sub(t.StartTime)
	}
	return time.Since(t.StartTime)
}

// saveTask persists task state to disk
func (m *Manager) saveTask(task *Task) error {
	task.mu.RLock()
	defer task.mu.RUnlock()

	data, err := json.MarshalIndent(task, "", "  ")
	if err != nil {
		return err
	}

	filename := filepath.Join(m.storePath, fmt.Sprintf("%s.json", task.ID))
	return os.WriteFile(filename, data, 0644)
}

// loadTasks loads all tasks from disk
func (m *Manager) loadTasks() {
	files, err := filepath.Glob(filepath.Join(m.storePath, "*.json"))
	if err != nil {
		return
	}

	for _, file := range files {
		data, err := os.ReadFile(file)
		if err != nil {
			continue
		}

		var task Task
		if err := json.Unmarshal(data, &task); err != nil {
			continue
		}

		m.tasks[task.ID] = &task
	}
}

// CleanupOldTasks removes completed tasks older than the specified duration
func (m *Manager) CleanupOldTasks(maxAge time.Duration) {
	m.mu.Lock()
	defer m.mu.Unlock()

	cutoff := time.Now().Add(-maxAge)
	for id, task := range m.tasks {
		if task.IsComplete() && task.StartTime.Before(cutoff) {
			delete(m.tasks, id)
			filename := filepath.Join(m.storePath, fmt.Sprintf("%s.json", id))
			os.Remove(filename)
		}
	}
}

// PrintStatus prints the task status to stdout
func (t *Task) PrintStatus() {
	t.mu.RLock()
	defer t.mu.RUnlock()

	fmt.Printf("\nTask: %s\n", t.Name)
	fmt.Printf("ID: %s\n", t.ID)
	fmt.Printf("Status: %s\n", t.Status)
	fmt.Printf("Progress: %.1f%%\n", t.Progress)
	fmt.Printf("Started: %s\n", t.StartTime.Format(time.RFC3339))

	if t.EndTime != nil {
		fmt.Printf("Completed: %s\n", t.EndTime.Format(time.RFC3339))
		fmt.Printf("Duration: %s\n", t.Duration())
	}

	if t.Error != "" {
		fmt.Printf("Error: %s\n", t.Error)
	}

	if t.OutputFile != "" {
		fmt.Printf("Output: %s\n", t.OutputFile)
	}
}
