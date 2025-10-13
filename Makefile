.PHONY: help build-cli build-cloud build-desktop test clean install

help: ## Show this help message
	@echo "LowerPlane Compliance Toolkit - Makefile"
	@echo ""
	@echo "Available targets:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-20s\033[0m %s\n", $$1, $$2}'

build-cli: ## Build all CLI tools
	@echo "🔨 Building CLI tools..."
	@cd tools/cli/soc2-check && go build -o ../../../bin/soc2-check ./cmd/soc2-check
	@cd tools/cli/mfa-status && go build -o ../../../bin/mfa-status ./cmd/mfa-status
	@cd tools/cli/public-bucket && go build -o ../../../bin/public-bucket ./cmd/public-bucket
	@echo "✅ CLI tools built successfully in bin/"

build-soc2-check: ## Build soc2-check tool
	@echo "🔨 Building soc2-check..."
	@cd tools/cli/soc2-check && go build -o ../../../bin/soc2-check ./cmd
	@echo "✅ Built: bin/soc2-check"

build-mfa-status: ## Build mfa-status tool
	@echo "🔨 Building mfa-status..."
	@cd tools/cli/mfa-status && go build -o ../../../bin/mfa-status ./cmd
	@echo "✅ Built: bin/mfa-status"

build-public-bucket: ## Build public-bucket tool
	@echo "🔨 Building public-bucket..."
	@cd tools/cli/public-bucket && go build -o ../../../bin/public-bucket ./cmd
	@echo "✅ Built: bin/public-bucket"

install-deps-cli: ## Install Go dependencies for CLI tools
	@echo "📦 Installing Go dependencies..."
	@cd tools/cli/soc2-check && go mod download
	@cd tools/cli/mfa-status && go mod download
	@cd tools/cli/public-bucket && go mod download
	@echo "✅ Dependencies installed"

build-cloud: ## Build cloud tools
	@echo "🌐 Building cloud tools..."
	@echo "Building PolicyHub..."
	@cd tools/cloud/policy-hub/backend && npm install
	@cd tools/cloud/policy-hub/frontend && npm install
	@echo "✅ Cloud tools ready (use docker-compose to run)"

build-desktop: ## Build desktop applications
	@echo "🖥️  Building desktop applications..."
	@cd tools/desktop/compliance-desktop && npm install
	@echo "✅ Desktop apps ready"

start-policy-hub: ## Start PolicyHub with Docker Compose
	@echo "🚀 Starting PolicyHub..."
	@cd tools/cloud/policy-hub && docker-compose up -d
	@echo "✅ PolicyHub started"
	@echo "   Frontend: http://localhost:5173"
	@echo "   Backend:  http://localhost:3001"

stop-policy-hub: ## Stop PolicyHub
	@echo "🛑 Stopping PolicyHub..."
	@cd tools/cloud/policy-hub && docker-compose down
	@echo "✅ PolicyHub stopped"

test-cli: ## Run tests for CLI tools
	@echo "🧪 Running CLI tests..."
	@cd tools/cli/soc2-check && go test ./...
	@cd tools/cli/mfa-status && go test ./...
	@cd tools/cli/public-bucket && go test ./...
	@echo "✅ Tests completed"

clean: ## Clean build artifacts
	@echo "🧹 Cleaning build artifacts..."
	@rm -rf bin/
	@rm -rf dist/
	@rm -rf build/
	@find . -name "node_modules" -type d -exec rm -rf {} + 2>/dev/null || true
	@echo "✅ Clean complete"

install: build-cli ## Install CLI tools to /usr/local/bin
	@echo "📦 Installing CLI tools..."
	@mkdir -p /usr/local/bin
	@cp bin/soc2-check /usr/local/bin/
	@cp bin/mfa-status /usr/local/bin/
	@cp bin/public-bucket /usr/local/bin/
	@echo "✅ Installed to /usr/local/bin/"

uninstall: ## Uninstall CLI tools from /usr/local/bin
	@echo "🗑️  Uninstalling CLI tools..."
	@rm -f /usr/local/bin/soc2-check
	@rm -f /usr/local/bin/mfa-status
	@rm -f /usr/local/bin/public-bucket
	@echo "✅ Uninstalled"

demo: build-cli ## Build and run demo
	@echo "🎬 Running demo..."
	@echo ""
	@echo "1. SOC 2 Check:"
	@./bin/soc2-check --provider aws --region us-east-1
	@echo ""
	@echo "2. MFA Status:"
	@./bin/mfa-status --all
	@echo ""
	@echo "3. Public Bucket Scan:"
	@./bin/public-bucket --provider all
	@echo ""
	@echo "✅ Demo complete!"

dev: ## Start development environment
	@echo "🚀 Starting development environment..."
	@echo "This will start PolicyHub in development mode"
	@cd tools/cloud/policy-hub && docker-compose up

fmt: ## Format Go code
	@echo "🎨 Formatting Go code..."
	@find tools/cli -name "*.go" -exec gofmt -w {} \;
	@echo "✅ Formatting complete"

lint: ## Run linters
	@echo "🔍 Running linters..."
	@which golangci-lint > /dev/null || (echo "❌ golangci-lint not installed. Install: brew install golangci-lint" && exit 1)
	@cd tools/cli/soc2-check && golangci-lint run
	@cd tools/cli/mfa-status && golangci-lint run
	@cd tools/cli/public-bucket && golangci-lint run
	@echo "✅ Linting complete"

.DEFAULT_GOAL := help
