PASOS: 


1# En el contenedor del backend: 
        - cp .env.example .env
        -php artisan key:generate
        -chmod -R 777 storage
        
2# -en el .env de laravel cambiar las sessions a file. Para esto se necesitan estos comandos dentro del contenedor del back. 
- ENTRAR EN EL CONTENEDOR BACK docker exec -it backend bash
- apt update && apt install nano -y
DB_CONNECTION=mysql
DB_HOST=db
DB_PORT=3306
DB_DATABASE=pixiePantry
DB_USERNAME=root
DB_PASSWORD=root
APP_URL=https://alejandramm25.iesmontenaranco.com:8000

SESSIONS = file
        

3# El viteConfig del front debe de estar de la siguiente manera. 
                server: {
                host: true,
                port: 80,
                allowedHosts: ['alejandramm25.iesmontenaranco.com'], 
                },
