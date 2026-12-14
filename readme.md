# Uppgift 2.2, REST-webbtjänst med backend-ramverk

Denna uppgift går ut på att skapa en REST-webbtjänst med valfritt backend-ramverk. Jag har valt att skapa en webbtjänst med hjälp av backend-ramverket Hapi. Med webbtjänsten kan jag hålla koll på min vinylsamling.

## Routes

| Metod  | Route       | Funktion                        |
| ------ | ----------- | ------------------------------- |
| GET    | /records    | Hämta alla vinylskivor          |
| GET    | /records/id | Hämta vinylskiva med valt id    |
|        |             |                                 |
| POST   | /records    | Lägg till ny vinylskiva         |
|        |             |                                 |
| PUT    | /records/id | Redigera vinylskiva med valt id |
|        |             |                                 |
| DELETE | /records/id | Radera vinylskiva med valt id   |

## Databas

Webbtjänsten ansluter till MongoDb via Mongoose.

## Använd webbtjänsten

Webbtjänsten finns tillgänglig vid:
https://hapi-tvrd.onrender.com/
