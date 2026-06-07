
import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const DetallePedido= sequelize.define('DetallePedido', {
  id_pedido: { 
    type: DataTypes.INTEGER, 
    allowNull: false 
  },
   id_producto: { 
    type: DataTypes.INTEGER, 
    allowNull: false 
  },
   cantidad: { 
    type: DataTypes.INTEGER, 
    allowNull: false 
  },
  precio_unitario: { 
    type: DataTypes.DECIMAL(10, 2),
    validate: { min: 0 } 
  },
   subtotal: { 
    type: DataTypes.DECIMAL(10.2), 
    allowNull: false 
  }
  
});

export default DetallePedido;