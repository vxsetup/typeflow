export const goSnippets = [
    `func main() {
    ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
    defer cancel()
    
    if err := doWork(ctx); err != nil {
        log.Fatal(err)
    }
}`,
    `type Server struct {
    router *mux.Router
    db     *sql.DB
}

func NewServer(db *sql.DB) *Server {
    return &Server{
        router: mux.NewRouter(),
        db:     db,
    }
}`,
    `func worker(id int, jobs <-chan int, results chan<- int) {
    for j := range jobs {
        time.Sleep(time.Second)
        results <- j * 2
    }
}`,
    `type Config struct {
    Port     int    \`json:"port"\`
    Host     string \`json:"host"\`
    Database string \`json:"database"\`
}

func LoadConfig(path string) (*Config, error) {
    data, err := os.ReadFile(path)
    if err != nil {
        return nil, err
    }
    var cfg Config
    return &cfg, json.Unmarshal(data, &cfg)
}`
];
