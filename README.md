## Run app :
 - Create .env
 - Run : docker build -t four-souls-counters .
 - On powershell : docker run --rm -it -d -p 80:80  -v $(pwd):/var/www/html --name four-souls-counters four-souls-counters
 - On git bash : docker run --rm -it -d -p 80:80 -v "$(pwd -W):/var/www/html" --name four-souls-counters four-souls-counters
 - In container bash :
   - Run : composer install | chown -R www-data:www-data /var/www/html/storage /var/www/html/bootstrap/cache
   - Run : php artisan key:generate
   - Run : npm i
   - Run : npm start or npm build
   
