package main

import (
	"embed"
	"fmt"
	"log"

	"github.com/BlackIQ/gin-playground-001-todo/internal/config"
	"github.com/BlackIQ/gin-playground-001-todo/internal/inits"
	"github.com/BlackIQ/gin-playground-001-todo/internal/router"
)

//go:embed all:frontend/dist
var distFS embed.FS

func init() {
	inits.LoadEnv()
	inits.ConnectDatabase()
}

func main() {
	cfg := config.GetConfig()

	r := router.SetupRouter(&distFS)

	addr := fmt.Sprintf("0.0.0.0:%v", cfg.Port)

	err := r.Run(addr)

	if err != nil {
		log.Fatal("\n-> Error: Running Gin")
		log.Fatal(err)
	}
}
