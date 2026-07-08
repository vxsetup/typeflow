export const bashSnippets = [
    `#!/bin/bash
set -euo pipefail

for pod in $(kubectl get pods -o name); do
    kubectl logs "$pod" --tail=100
done`,
    `docker run -d \\
  --name myapp \\
  -p 8080:8080 \\
  -v $(pwd)/data:/app/data \\
  -e NODE_ENV=production \\
  myapp:latest`,
    `kubectl apply -f deployment.yaml
kubectl rollout status deployment/myapp
kubectl get pods -l app=myapp -w`,
    `#!/bin/bash
if [ "$1" == "deploy" ]; then
    docker build -t myapp:$VERSION .
    docker push myapp:$VERSION
    kubectl set image deployment/myapp app=myapp:$VERSION
fi`
];
