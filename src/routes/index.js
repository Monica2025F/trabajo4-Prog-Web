import { Router } from "express";

import categoria from "./categoriaRoutes.js";
import cliente from "./clienteRoutes.js";
import detallePedido from "./detallePedidoRoutes.js";
import pedido from "./pedidoRoutes.js";
import producto from "./productoRoutes.js";
import usuario from "./usuarioRoutes.js";

const router = Router(); 
    
    app.use('/api/producto', productoRoutes)
    app.use('/api/usuario', usuarioRoutes)
    app.use('/api/pedido', pedidoRoutes)
    app.use('/api/detallePedido', detallePedidoRoutes)
    app.use('/api/cliente', clienteRoutes)
    app.use('/api/categoria', categoriaRoutes)
    
export default router;


