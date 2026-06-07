
import { DataTypes } from 'sequelize';
import { sequelize } from '../config/database.js';

const Usuario = sequelize.define('UsuarioAdmin', {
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
  password: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  rol: { 
    type: DataTypes.STRING, 
    allowNull: false 
  },
  fecha_creacion: { 
    type: DataTypes.DATE, 
    allowNull: false 
  }
  
});

export default Usuario;