package main

import (
	"fmt"
	"log"

	"github.com/BlackIQ/gin-playground-001-todo/internal/config"
	"github.com/BlackIQ/gin-playground-001-todo/internal/inits"
	"github.com/BlackIQ/gin-playground-001-todo/internal/router"
)

func init() {
	inits.LoadEnv()
	inits.ConnectDatabase()
}

func main() {
	cfg := config.GetConfig()

	r := router.SetupRouter()

	addr := fmt.Sprintf("0.0.0.0:%v", cfg.Port)

	err := r.Run(addr)

	if err != nil {
		log.Fatal("\n-> Error: Running Gin")
		log.Fatal(err)
	}
}
