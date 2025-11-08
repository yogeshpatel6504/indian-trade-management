using Application.DTOs;
namespace Application.Brokers
{
    public interface IAngelOneService
    {
        Task<string> AuthenticateAsync(string clientCode, string apiKey);
        Task<OrderDto> PlaceOrderAsync(OrderRequestDto request);
        Task<IEnumerable<TradeDto>> GetTradesAsync(string accessToken);
    }
}