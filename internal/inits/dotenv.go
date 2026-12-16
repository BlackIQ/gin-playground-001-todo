package inits

import (
	"log"

	"github.com/BlackIQ/gin-playground-001-todo/internal/config"

	"github.com/joho/godotenv"
)

func LoadEnv() {
	err := godotenv.Load(".env")

	if err != nil {
		log.Println(err)
	}

	if err := config.LoadConfig(); err != nil {
		log.Fatal(err)
	}
}
