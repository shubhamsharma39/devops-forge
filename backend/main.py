from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import random
import time

app = FastAPI(
    title="DevOpsForge API",
    description="Python FastAPI backend for DevOpsForge systems dashboard",
    version="1.0.0"
)

# Enable CORS for local development when frontend and backend run on different ports
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ChatRequest(BaseModel):
    message: str

class CalculatorRequest(BaseModel):
    cpu: int
    memory: int
    storage: int
    replicas: int
    provider: str

@app.get("/api/health")
def health_check():
    return {"status": "healthy", "timestamp": time.time(), "service": "FastAPI"}

@app.get("/api/metrics")
def get_metrics():
    # Returns dynamic randomized system load metrics simulating live dashboard telemetry
    return {
        "cpu_usage": round(random.uniform(15.0, 45.0), 1),
        "memory_usage": round(random.uniform(40.0, 65.0), 1),
        "network_latency": round(random.uniform(8.0, 22.0), 2),
        "active_pods": random.randint(12, 18),
        "requests_per_second": random.randint(850, 1250),
        "timestamp": int(time.time())
    }

@app.post("/api/consultant")
def chat_consultant(req: ChatRequest):
    msg = req.message.lower()
    
    # Custom intelligence responses matching typical user inputs
    if "price" in msg or "cost" in msg or "billing" in msg:
        reply = "We typically reduce cloud bills by 30% to 45% using Kubernetes node rightsizing, spot instances, and automated serverless scale-down schedules. Shall we audit your setup?"
    elif "kubernetes" in msg or "k8s" in msg or "docker" in msg:
        reply = "We build multi-region high-availability EKS/GKE clusters using Terraform, GitOps (ArgoCD), and Linkerd mesh. This ensures 99.99% uptime and self-healing deployments."
    elif "security" in msg or "compliance" in msg or "secure" in msg:
        reply = "Our builds are hardened with automated DevSecOps scanners (Trivy, SonarQube) in the CI/CD pipeline, IAM least-privilege policies, and CloudTrail auditing."
    elif "ci/cd" in msg or "pipeline" in msg or "jenkins" in msg or "github" in msg:
        reply = "We design GitOps-driven deployment pipelines. A developer push automatically runs unit/lint tests, builds Docker images, scans for CVEs, and deploys to staging."
    else:
        reply = "DevOpsForge systems are online. We automate CI/CD, Kubernetes infrastructure, cloud migrations, and prometheus observability. Let us know how we can optimize your cloud architecture!"

    return {
        "reply": reply,
        "agent": "DevOpsForge AI Consultant",
        "timestamp": int(time.time())
    }

@app.post("/api/calculator")
def calculate_cost(req: CalculatorRequest):
    # Standard pricing configurations
    cpu_rate = 12.50 # $ per core per month
    mem_rate = 3.20  # $ per GB per month
    storage_rate = 0.08 # $ per GB per month
    
    # Calculate monthly provisioned cost
    monthly_provisioned = (req.cpu * cpu_rate + req.memory * mem_rate + req.storage * storage_rate) * req.replicas
    
    # Cloud providers markup/discount
    provider_multiplier = 1.0
    if req.provider.lower() == "aws":
        provider_multiplier = 1.15
    elif req.provider.lower() == "gcp":
        provider_multiplier = 1.10
    elif req.provider.lower() == "azure":
        provider_multiplier = 1.12
        
    total_cost = monthly_provisioned * provider_multiplier
    
    # Right-sizing savings simulation (35% average saving)
    optimized_cost = total_cost * 0.65
    
    return {
        "provider": req.provider,
        "provisioned_cost": round(total_cost, 2),
        "optimized_cost": round(optimized_cost, 2),
        "monthly_savings": round(total_cost - optimized_cost, 2),
        "percentage_saved": 35.0
    }
