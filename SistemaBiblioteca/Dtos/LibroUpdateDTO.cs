using System.ComponentModel.DataAnnotations;
using SistemaBiblioteca.Models;

namespace SistemaBiblioteca.Dtos
{
    public class LibroUpdateDTO 
    {
        public string? TituloLibro { get; set; }
        public string? ApellidoAutor { get; set; }
        public string? NombreAutor { get; set; }
        public string? AreadeConocimiento { get; set; }
        public string? Publicador { get; set; }
        public string? TramoAsignado { get; set; }
    }
}
