const {createClient}=require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASS,
    socket: {
        host: 'redis-15978.c91.us-east-1-3.ec2.cloud.redislabs.com',
        port: 15978
    }
});

// Without this listener, any dropped connection (idle timeout, network blip)
// throws an uncaught 'error' event and crashes the entire Node process.
redisClient.on('error', (err) => {
    console.log('Redis Client Error:', err.message);
});

module.exports=redisClient;

// redis-13727.c305.ap-south-1-1.ec2.redns.redis-cloud.com