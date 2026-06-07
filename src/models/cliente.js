
import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Cliente = sequelize.define('Cliente', {
  nombre: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  apellido: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  email: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  telefono: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  direccion: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  fecha_registro: { 
    type: DataTypes. DATE, 
    allowNull: false 
  } 
});

export default Cliente;