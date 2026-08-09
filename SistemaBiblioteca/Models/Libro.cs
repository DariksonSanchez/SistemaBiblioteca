using System.ComponentModel.DataAnnotations;
using SistemaBiblioteca.Enums;
namespace SistemaBiblioteca.Models
{
    public class Libro
    {

        public int Id { get; set; }
        [Required (ErrorMessage = "no puedes dejar este campo vacio")]
        [MaxLength(8, ErrorMessage ="el codigo debe ser de 8 caracteres")]
        public string CodigoLibro { get; set; }
        [Required(ErrorMessage = "no puedes dejar este campo vacio")]
        public string TituloLibro { get; set; }
        [Required(ErrorMessage = "no puedes dejar este campo vacio")]
        public string ApellidoAutor { get; set; }
        [Required(ErrorMessage = "no puedes dejar este campo vacio")]
        public string NombreAutor { get; set; }
        [Required(ErrorMessage = "no puedes dejar este campo vacio")]
        public string AreadeConocimiento { get; set; }
        [Required(ErrorMessage = "no puedes dejar este campo vacio")]
        public string Publicador { get; set; }
        [Required(ErrorMessage = "no puedes dejar este campo vacio")]
        public string TramoAsignado { get; set; }
        
        public DateTime? FechaPrestamo { get; set; }
        
        public DateTime? FechaDevolucion { get; set; }
        
        public EstadoLibro Estado {get;set;}
    }
}
