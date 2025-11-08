using Domain.Entities;
using Microsoft.EntityFrameworkCore;

namespace Persistence
{
    public class BrokerDbContext : DbContext
    {
        public BrokerDbContext(DbContextOptions<BrokerDbContext> options) : base(options) { }

        public DbSet<Order> Orders { get; set; }
        // Add DbSet for Users, BrokerAccounts, Trades, Holdings, RefreshTokens, Logs
    }
}
