import {prisma} from '../config/prisma.js'
//findAll devolver todos los alumanos , con opcion de filtrado por grado

export const findAll=({grado}= {}) =>{
return prisma.alumno.findMany({
    where: grado ? {grado}: undefined,
});
};
//findById - devuleve un alumno por su ID

export const findById=(id)=>{
    return prisma.alumno.findUnique({
        where: {id},
    });
};

// FindByNombreCompleto - devuleve un alumno por su nombre
export const findByNombreCompleto =(nombre, apellido)=>{
   return prisma.alumno.findFirst({
    where:{nombre,apellido},
   })
};

// save - agregar un nuevo alumno  a la base de datos

export const save =({nombre, apellido, gradp, seccion})=>{
   return prisma.alumno.create({
    data:{nombre,apellido,grado,seccion},
   });
};

//update - Actuliza un alumno
export const updateById=(id,campos)=>{
 return prisma.alumno.update({
    where:{id},
    data:campos,
 })
};

//delete - Elimina un alumno por su id
export const deleteById= (id)=>{
   return prisma.alumno.delete({
    where:{id},
   })
}


