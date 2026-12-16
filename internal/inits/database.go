package inits

import (
	"github.com/BlackIQ/gin-playground-001-todo/internal/database"
)

func ConnectDatabase() {
	database.InitDB()
}
