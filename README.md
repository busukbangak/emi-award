# emi-award-projektseite
Um die Webseite zu kompilieren und lokal aufzurufen, muss sichergestellt werden, dass auf
dem Computer Node.js (https://nodejs.org/en/) installiert ist. Mithilfe der Anwendung
können Kommandozeilenbefehle ausgeführt werden, um die benötigten Pakete für das Projekt
zu installieren und dementsprechend zu kompilieren. Die nötigen Befehle für die 
Kommandozeile werden unten aufgezeigt und müssen im Projektordner (root) ausgeführt 
werden. 

## Projektstruktur

```
|- src
|   |- assets    > Assets
|   |- core      > Plugins und Core Features
|   |- layout    > Generelles Seiten layout
|   |- views     > Seiten
|   |- shared    > Geteilte Ressourcen
```

## Projekt Setup 
### Benötigte Pakete installieren
```
npm install
```

### Kompiliert das Projekt für die Entwicklung (Aufrufen der Webseite über: http://localhost:8080/)
```
npm run serve
```

### Kompiliert das Projekt für die Produktion (Kompilierte Dateien befinden sich im 'dist' Ordner)
```
npm run build
```