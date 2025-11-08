namespace Application.DTOs
{
    public class TradeDto
    {
        public Guid Id { get; set; }
        public string Symbol { get; set; }
        public int Quantity { get; set; }
        public decimal Price { get; set; }
        public string Type { get; set; }
        public string Status { get; set; }
        public DateTime TradeDate { get; set; }
    }
}