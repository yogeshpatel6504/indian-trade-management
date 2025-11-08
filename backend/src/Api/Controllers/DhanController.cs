using Application.Brokers;
using Application.DTOs;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;

namespace Api.Controllers
{
    [ApiController]
    [Route("api/v1/dhan")]
    public class DhanController : ControllerBase
    {
        private readonly IDhanService _dhanService;
        public DhanController(IDhanService dhanService) => _dhanService = dhanService;

        [HttpPost("authenticate")]
        public async Task<IActionResult> Authenticate([FromBody] AuthRequestDto dto)
        {
            var token = await _dhanService.AuthenticateAsync(dto.ClientCode, dto.ApiKey);
            return Ok(new { accessToken = token });
        }

        [HttpPost("orders")]
        public async Task<IActionResult> PlaceOrder([FromBody] OrderRequestDto dto)
        {
            var result = await _dhanService.PlaceOrderAsync(dto);
            return Ok(result);
        }

        [HttpGet("trades")]
        public async Task<IActionResult> GetTrades([FromHeader] string accessToken)
        {
            var trades = await _dhanService.GetTradesAsync(accessToken);
            return Ok(trades);
        }
    }

    public class AuthRequestDto
    {
        public string ClientCode { get; set; }
        public string ApiKey { get; set; }
    }
}
