package router

import (
	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"

	"github.com/BlackIQ/gin-playground-001-todo/internal/handlers"
	"github.com/BlackIQ/gin-playground-001-todo/internal/middlewares"
)

func SetupRouter() *gin.Engine {
	router := gin.Default()

	router.Use(cors.Default())

	apiRouter := router.Group("/api")

	authRouter := apiRouter.Group("/auth")

	authRouter.POST("/signup", handlers.Signup)
	authRouter.POST("/signin", handlers.Signin)

	userRouter := apiRouter.Group("/users")
	userRouter.Use(middlewares.AuthMiddleware())

	userRouter.GET("/me", handlers.Me)

	todoRouter := apiRouter.Group("/todos")
	todoRouter.Use(middlewares.AuthMiddleware())

	todoRouter.GET("", handlers.AllTodos)
	todoRouter.GET("/:id", handlers.OneTodo)
	todoRouter.POST("", handlers.CreateTodo)
	todoRouter.PATCH("/:id", handlers.UpdateTodo)
	todoRouter.DELETE("/:id", handlers.DeleteTodo)

	return router
}
