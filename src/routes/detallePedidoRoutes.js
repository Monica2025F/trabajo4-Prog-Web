import { Router } from 'express';
import {DetallePedido as models } from '../models/index.js'; 

let nombre = {
    modelo: "detallePedido",
    modeloPlural: "detallePedidos",
    modeloMayuscula: "DetallePedido"
}

    const router = Router();

        router.get('/', async (req, res) => {
        try {
            /*
            Producto.findAll(): Obtiene todos los productos que haya guardados en la DB
            */
            const instance = await models.findAll();
            res.status(200).json(instance);
        } catch (error) {
            res.status(500).json({ message: 'Error al obtener ${nombre.modeloPlural}', error: error.message });
        }
    });

    // Obtener uno producto por su id
    router.get('/:id', async (req, res) => {
        try {
            const { id } = req.params;
            /*
            Product.findByPk(id): Similar a findAll, pero obteniendo sólo el registro que coincida con el ID proporcionado.
            */
            const instance = await models.findByPk(id);
            if (instance) {
                res.status(200).json(instance);
            } else {
                res.status(404).json({ message: '${nombre.modeloMayuscula} no encontrado' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error al obtener producto ${nombre.modelo}', error: error.message });
        }
    });

    // POST Crear uno nuevo
    router.post('/', async (req, res) => {
        try {
            
            // Crea un nuevo producto. 
            const newInstance = await models.create(req.body);
            res.status(201).json(newInstance) ;
        } catch (error) {
            if (error.name === 'SequelizeValidationError' || error.name === 'SequelizeUniqueConstraintError') {
                // A veces, pueden ocurrir multiples errores a la vez, el detalle lo encontramos en `error.errors`, el cual es un array y podemos mapearlo.
                return res.status(400).json({ message: 'Error de validación', errors: error.errors ? error.errors.map(e => e.message) : error.message });
            }
            res.status(500).json({ message: 'Error al crear ${nombre.modelo}', error: error.message });
        }
    });

    // PUT  (Actualizar uno existente)
    router.put('/:id', async (req, res) => {
        try {
            const { id } = req.params;
            const instance = await models.findByPk(id);
            if (instance) {
                const updateInstance = await instance.update(req.body);
                res.status(200).json(updateInstance);
            } else {
                res.status(404).json({ message: '${nombre.modelo} no encontrado para actualizar' });
            }
        } catch (error) {
            if (error.name === 'SequelizeValidationError') {
                return res.status(400).json({ message: 'Error de validación', error: error.message });
            }
            res.status(500).json({ message: 'Error al actualizar ${nombre.modelo}', error: error.message });
        }
    });

    // DELETE /api/products/:id (Eliminar uno)
    router.delete('/:id', async (req, res) => {
        try {
            const { id } = req.params;
            // Product.destroy({ where: { id } }): Elimina el producto filtrando por el campo `id`. Devuelve la cantidad de registros afectados por la eliminación.
            const resultado = await models.destroy({ where: { id: id } });
            if (resultado > 0) {
                res.status(200).json({ message: '${nombre.modeloMayuscula} eliminado exitosamente' });
            } else {
                res.status(404).json({ message: '${nombre.modeloMayuscula} no encontrado para eliminar' });
            }
        } catch (error) {
            res.status(500).json({ message: 'Error al eliminar ${nombre.modelo}', error: error.message });
        }
    });

    export default router;