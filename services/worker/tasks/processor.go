package tasks

import "log"

func ProcessQueue() {
    log.Println("Processing task queue...")
    // Simulated work
}

func SendNotification(userID string, message string) error {
    log.Printf("Sending notification to user %s: %s", userID, message)
    return nil
}
