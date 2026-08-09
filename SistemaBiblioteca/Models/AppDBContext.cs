using Microsoft.EntityFrameworkCore;

namespace SistemaBiblioteca.Models
{
    public class AppDBContext : DbContext
    {
        public AppDBContext(DbContextOptions <AppDBContext> options) 
            : base(options)
        {

        }


        public DbSet<Libro> Libros { get; set; } = null!;
    }
}
