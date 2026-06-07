import app from './src/app.js';
import { sequelize, testConnection } from './src/config/database.js';

import Producto from './src/models/producto.js'; 
import Categoria from "./src/models/categoria.js";
import Cliente from "./src/models/cliente.js";
import DetallePedido from "./src/models/detallePedido.js";
import Pedido from "./src/models/pedido.js";
import Usuario from "./src/models/usuario.js";


const startServer = async () => {
  try {
    // Paso A: Verificar la conexión
    await testConnection();

    // Paso B: Crear tablas (si no existen)
    await sequelize.sync({ force: false });
    console.log('✅ Tablas sincronizadas');

    // Paso C: Abrir el puerto
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`🚀 App corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('💥 Error fatal:', error);
  }
};

startServer();