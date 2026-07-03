import * as AlumnoService from '../services/alumno.service.js';

//getAll -Devuelve todos los alumnos , con opcion de filtrar por grado
export const getAll = async (req,res) =>{
    
      const{grado}= req.query;
      const alumnos= await AlumnoService.getAll({grado});
      res.json(alumnos);
   
};

//getById -Devuelve un alumno por su ID
export const getById = async (req,res) =>{
    
     const alumno =await AlumnoService.getById(req.params.id);
     res.json(alumno);
    
};

//Create - Agregar un nueuvo alumno a la base de datos
export const create = async (req,res) =>{
    
  const nuevoAlumno= await AlumnoService.create({
     nombre:req.body?.nombre,
     apellido:req.body?.apellido,
     grado:req.body?.grado,
     seccion:req.body?.seccion
  });
  res.status(201).json(nuevoAlumno);

};

//update - Actualizarr un alumno existe.
export const update = async (req,res) =>{
   
const alumnoActualizado= await  AlumnoService.update(Number(req.params.id), req.body);
    res.json(alumnoActualizado);

};

//remove - Elimina un alumno por su ID
export const remove = async(req,res) =>{
   
  await AlumnoService.remove(Number(req.params.id));
  res.status(204).send();
   
};
