
import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Pedido = sequelize.define('Pedido', {
  
  fecha_pedido: { 
    type: DataTypes.INTEGER, 
    allowNull: false 
  },
  total: { 
    type: DataTypes.DECIMAL(10, 2),
    validate: { min: 0 } 
  },
  estado: { 
     type: DataTypes.STRING, 
     allowNull: false 
  },
  id_cliente: { 
    type: DataTypes.INTEGER, 
    allowNull: false 
  }
});

export default Pedido;