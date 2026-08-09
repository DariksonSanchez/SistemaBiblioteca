using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SistemaBiblioteca.Models;
using SistemaBiblioteca.Dtos;
using SistemaBiblioteca.Enums;

namespace SistemaBiblioteca.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LibroController : ControllerBase
    {
        private readonly AppDBContext _dBContext;

        public LibroController(AppDBContext dBContext)
        {
            _dBContext = dBContext;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Libro>>> GetLibros()
        {
            if(_dBContext.Libros == null)
            {
                return NotFound();
            }
            return await _dBContext.Libros.ToListAsync();
        }

        [HttpGet("{CodigoLibro}")]
        public async Task<ActionResult<Libro>> GetLibroById(string CodigoLibro)
        {
            if(_dBContext.Libros is null)
            {
                return NotFound();
            }
            var libro = await _dBContext.Libros.FirstOrDefaultAsync(x => x.CodigoLibro == CodigoLibro);
            if(libro is null)
            {
                return NotFound();
            }

            return libro;
        }

        [HttpPost]
        public async Task<ActionResult<Libro>> AgregarLibro(Libro libro)
        {
            _dBContext.Libros.Add(libro);
            await _dBContext.SaveChangesAsync();
            return CreatedAtAction(nameof(GetLibros), new {id = libro.Id}, libro);
        }

        [HttpPut("{CodigoLibro}")]
        public async Task<ActionResult<Libro>> EditarLibro(string CodigoLibro, LibroUpdateDTO libro)
        {
            var libroExistente = await _dBContext.Libros.FirstOrDefaultAsync(x => x.CodigoLibro == CodigoLibro);
            if (libroExistente is null)
            {
                return NotFound();
            }
            try
            {
                if (!string.IsNullOrEmpty(libro.TituloLibro))
                {
                    libroExistente!.TituloLibro = libro.TituloLibro;
                }
                
                if (!string.IsNullOrEmpty(libro.ApellidoAutor))
                {
                    libroExistente!.ApellidoAutor = libro.ApellidoAutor;
                }
                if (!string.IsNullOrEmpty(libro.NombreAutor))
                {
                    libroExistente!.NombreAutor = libro.NombreAutor;
                }
                
                if (!string.IsNullOrEmpty(libro.AreadeConocimiento))
                {
                    libroExistente!.AreadeConocimiento = libro.AreadeConocimiento;
                }
               
                if (!string.IsNullOrEmpty(libro.Publicador))
                {
                    libroExistente!.Publicador = libro.Publicador;
                }
                
                if (!string.IsNullOrEmpty(libro.TramoAsignado))
                {
                    libroExistente!.TramoAsignado = libro.TramoAsignado;
                }
             

                await _dBContext.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if(!LibroExiste(CodigoLibro)) { return NotFound(); }
                else { throw; }
            }
            return NoContent();
        }

        private bool LibroExiste(string CodigoLibro)
        {
            return (_dBContext.Libros?.Any(libro => libro.CodigoLibro == CodigoLibro)).GetValueOrDefault();
        }

        [HttpPut("{CodigoLibro}/prestar")]
        public async Task<ActionResult<Libro>> PrestarLibro(string CodigoLibro, PrestamoDTO  prestamo)
        {
            var libroExistente = await _dBContext.Libros.FirstOrDefaultAsync(x => x.CodigoLibro == CodigoLibro);
            if (libroExistente is null)
            {
                return NotFound();
            }
            try
            {
                libroExistente!.Estado = EstadoLibro.Prestado;
                libroExistente!.FechaPrestamo = prestamo.FechaPrestamo;
                
                await _dBContext.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if(!LibroExiste(CodigoLibro)) { return NotFound(); }
                else { throw; }
            }
            return NoContent();
        }
        
        [HttpPut("{CodigoLibro}/Devolver")]
        public async Task<ActionResult<Libro>> DevolverLibro(string CodigoLibro)
        {
            var libroExistente = await _dBContext.Libros.FirstOrDefaultAsync(x => x.CodigoLibro == CodigoLibro);
            if (libroExistente is null)
            {
                return NotFound();
            }
            try
            {
                libroExistente.Estado = EstadoLibro.EnSala;
                libroExistente.FechaPrestamo = null;
                libroExistente.FechaDevolucion = null;
                await _dBContext.SaveChangesAsync();
            }
            catch (Exception e)
            {
                if(!LibroExiste(CodigoLibro)) { return NotFound(); }
                else { throw; }
            }
            return NoContent();
        }
        
        [HttpPut("{CodigoLibro}/Renovar")]
        public async Task<ActionResult<Libro>> RenovarLibro(string CodigoLibro, RenovarDTO renovar)
        {
            var libroExistente = await _dBContext.Libros.FirstOrDefaultAsync(x => x.CodigoLibro == CodigoLibro);
            if (libroExistente is null)
            {
                return NotFound();
            }
            try
            {
                libroExistente.FechaDevolucion = renovar.FechaDevolucion;
                await _dBContext.SaveChangesAsync();
            }
            catch (Exception e)
            {
                if(!LibroExiste(CodigoLibro)) { return NotFound(); }
                else { throw; }
            }
            return NoContent();
        }
        
        [HttpPut("{CodigoLibro}/Salida")]
        public async Task<ActionResult<Libro>> SalidaLibro(string CodigoLibro)
        {
            var libroExistente = await _dBContext.Libros.FirstOrDefaultAsync(x => x.CodigoLibro == CodigoLibro);
            if (libroExistente is null)
            {
                return NotFound();
            }
            try
            {
                libroExistente.Estado = EstadoLibro.SalidaIrregular;
                await _dBContext.SaveChangesAsync();
            }
            catch (Exception e)
            {
                if(!LibroExiste(CodigoLibro)) { return NotFound(); }
                else { throw; }
            }

            return NoContent();
        }
        
        
        [HttpDelete("{CodigoLibro}")]
        public async Task<ActionResult<Libro>> BorrarLibro(string CodigoLibro)
        {
            if(_dBContext.Libros is null)
            {
                return NotFound();
            }
            var libro = await _dBContext.Libros.FirstOrDefaultAsync(x=> x.CodigoLibro == CodigoLibro);
            if(libro is null)
            {
                return NotFound();
            }
            _dBContext.Libros.Remove(libro);
            await _dBContext.SaveChangesAsync();
            return NoContent();
        }
    }
}
