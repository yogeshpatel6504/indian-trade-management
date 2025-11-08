namespace Application.DTOs
{
    public class OrderDto
    {
        public Guid Id { get; set; }
        public string Broker { get; set; }
        public string Symbol { get; set; }
        public int Quantity { get; set; }
        public decimal Price { get; set; }
        public string Status { get; set; }
        public DateTime CreatedAt { get; set; }
    }
}