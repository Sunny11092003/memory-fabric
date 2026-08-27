package main

import (
	"encoding/json"
	"log"
	"net/http"
)

type Memory struct {
	Title   string `json:"title"`
	Content string `json:"content"`
}

var memories []Memory

func enableCORS(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "http://localhost:3000")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

		if r.Method == "OPTIONS" {
			return
		}
		next.ServeHTTP(w, r)
	})
}

func main() {
	mux := http.NewServeMux()

	mux.HandleFunc("/memories", func(w http.ResponseWriter, r *http.Request) {
		switch r.Method {

		case "POST":
			var m Memory
			json.NewDecoder(r.Body).Decode(&m)
			memories = append(memories, m)
			json.NewEncoder(w).Encode(m)

		case "GET":
			json.NewEncoder(w).Encode(memories)
		}
	})

	log.Println("Server running on :8080")
	http.ListenAndServe(":8080", enableCORS(mux))
}