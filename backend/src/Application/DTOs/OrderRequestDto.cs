namespace Application.DTOs
{
    public class OrderRequestDto
    {
        public string Broker { get; set; }
        public string Symbol { get; set; }
        public int Quantity { get; set; }
        public decimal Price { get; set; }
        public string OrderType { get; set; }
    }
}