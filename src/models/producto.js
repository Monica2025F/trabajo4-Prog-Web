
import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Producto = sequelize.define('Producto', {
  nombre: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  descripcion: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  marca: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
   precio: { 
    type: DataTypes.DECIMAL(10, 2),
    validate: { min: 0 } 
},
stock: { 
    type: DataTypes.INTEGER,
    validate: { min: 0 } 
},
imagen: { 
    type: DataTypes.STRING,
    allowNull: false 
},
 id_categoria: { 
    type: DataTypes.INTEGER, 
    allowNull: false 
  }
  
});

export default Producto;