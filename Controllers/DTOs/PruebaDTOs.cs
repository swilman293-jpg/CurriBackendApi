namespace CurriBackendApi.DTOs
{
    public class PruebaPublicDto
    {
        public int Id { get; set; }
        public string Descripcion { get; set; } = string.Empty;
        public string ImagenUrl { get; set; } = string.Empty;
        public string Grupo { get; set; } = string.Empty;
        public DateTime CreatedAt { get; set; }
    }
}
