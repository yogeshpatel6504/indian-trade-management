using Domain.Entities;
using Microsoft.EntityFrameworkCore;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace Persistence.Repositories
{
    public class OrderRepository
    {
        private readonly BrokerDbContext _context;
        public OrderRepository(BrokerDbContext context) => _context = context;

        public async Task<Order> GetByIdAsync(Guid id) => await _context.Orders.FindAsync(id);
        public async Task<List<Order>> GetAllAsync() => await _context.Orders.ToListAsync();
        public async Task AddAsync(Order order)
        {
            await _context.Orders.AddAsync(order);
            await _context.SaveChangesAsync();
        }
        public async Task UpdateAsync(Order order)
        {
            _context.Orders.Update(order);
            await _context.SaveChangesAsync();
        }
        public async Task DeleteAsync(Guid id)
        {
            var order = await _context.Orders.FindAsync(id);
            if (order != null)
            {
                _context.Orders.Remove(order);
                await _context.SaveChangesAsync();
            }
        }
    }
}