Frontend - Users App

Aplicación móvil/web desarrollada con **Expo (React Native)** para gestionar usuarios a través del backend en **NestJS**.  

Permite:
Listar usuarios
Crear usuarios
Editar usuarios
Eliminar usuarios



## 🚀 Requisitos previos
- Node.js v18+
- Tener Expo CLI instalada:
  
npm install -g expo-cli
Tener corriendo el backend (API Gateway y Users Service) en http://localhost:3000.

Instalación

Desde la carpeta users-frontend:

npm install

Iniciar Expo:
npx expo start -c

Esto abrirá el servidor de Expo en tu terminal.
Ahí se generará un código QR.

Escanea el código con la aplicación Expo Go (disponible en Android/iOS).

Así podrás abrir la aplicación directamente en tu celular.

src/api/usersapi.ts

Se define la URL del backend:

const API = "http://192.168.100.74:3000/api/users"; 


Cambia 192.168.100.74 por tu IP local para probar en dispositivos físicos.
Para entorno web, puedes usar:

const API = "http://localhost:3000/api/users";

Estructura principal
users-frontend/
│── app/                # Páginas manejadas por Expo Router
│── src/api/            # Conexión al backend (Axios)
│── index.tsx           # Pantalla principal (CRUD de usuarios)
│── tsconfig.json
│── package.json

Stack Tecnológico

React Native (con Expo)

Expo Router

Axios para llamadas HTTP

TypeScript

Funcionamiento

Al abrir la aplicación con Expo Go (escaneando el QR), se carga la pantalla de Gestión de Usuarios.

Desde ahí puedes:

Agregar un usuario (nombre + email)

Editar un usuario existente

Eliminar usuarios

Ver la lista completa de usuarios registrados en la base de datos

Los cambios se reflejan en el backend NestJS con PostgreSQL.

<img width="748" height="576" alt="image" src="https://github.com/user-attachments/assets/54054feb-fafa-47a4-9a85-9776459b3720" />

<img width="704" height="569" alt="image" src="https://github.com/user-attachments/assets/b74e68ec-98ad-44c1-bae7-ce69c36103f4" />


