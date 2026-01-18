package main

import (
    "log"
    "net/http"

    "github.com/gorilla/mux"
    "polyglot-monorepo/apps/api/handlers"
)

func main() {
    r := mux.NewRouter()

    // Health endpoint
    r.HandleFunc("/health", handlers.HealthCheck).Methods("GET")

    // User endpoints
    r.HandleFunc("/users", handlers.GetUsers).Methods("GET")
    r.HandleFunc("/users/{id}", handlers.GetUserByID).Methods("GET")
    r.HandleFunc("/users", handlers.CreateUser).Methods("POST")
    r.HandleFunc("/users/{id}", handlers.UpdateUser).Methods("PUT")
    r.HandleFunc("/users/{id}", handlers.DeleteUser).Methods("DELETE")

    log.Println("🚀 Go API server running on :8080")
    log.Fatal(http.ListenAndServe(":8080", r))
}
