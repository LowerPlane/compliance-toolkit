package config

import (
	"encoding/json"
	"os"
	"path/filepath"
)

type Config struct {
	AWSRegion      string `json:"aws_region"`
	GCPProject     string `json:"gcp_project"`
	AzureSubscription string `json:"azure_subscription"`
	OutputFormat   string `json:"output_format"`
	Verbose        bool   `json:"verbose"`
}

func Load(configPath string) (*Config, error) {
	if configPath == "" {
		configPath = filepath.Join(os.Getenv("HOME"), ".lowerplane", "config.json")
	}

	cfg := &Config{
		AWSRegion:    "us-east-1",
		OutputFormat: "json",
		Verbose:      false,
	}

	if _, err := os.Stat(configPath); os.IsNotExist(err) {
		return cfg, nil
	}

	data, err := os.ReadFile(configPath)
	if err != nil {
		return nil, err
	}

	if err := json.Unmarshal(data, cfg); err != nil {
		return nil, err
	}

	return cfg, nil
}

func (c *Config) Save(configPath string) error {
	if configPath == "" {
		configPath = filepath.Join(os.Getenv("HOME"), ".lowerplane", "config.json")
	}

	dir := filepath.Dir(configPath)
	if err := os.MkdirAll(dir, 0755); err != nil {
		return err
	}

	data, err := json.MarshalIndent(c, "", "  ")
	if err != nil {
		return err
	}

	return os.WriteFile(configPath, data, 0644)
}
