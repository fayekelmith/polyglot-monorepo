package main

import (
    "log"
    "time"

    "polyglot-monorepo/services/worker/tasks"
)

func main() {
    log.Println("🔧 Worker service starting...")
    
    ticker := time.NewTicker(10 * time.Second)
    defer ticker.Stop()
    
    for range ticker.C {
        tasks.ProcessQueue()
    }
}
