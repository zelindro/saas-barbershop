# saas-barbershop

SaaS Barbershop is a web application designed to streamline appointment scheduling for barbershops. It allows customers to easily browse available time slots, select services, and book appointments online, while barbershop owners can manage their daily schedule in a centralized, user-friendly dashboard.

## Setup

Create a `.env` file in the project root.

### Option A (recommended): full connection string

Set `MONGODB_URI` with the connection string from MongoDB Atlas (Connect → Drivers).

Example:

```env
MONGODB_URI=mongodb+srv://<user>:<pass>@projeto0.m5cm8mf.mongodb.net/?retryWrites=true&w=majority&appName=Projeto0
```

### Option B: username/password (builds the URI automatically)

```env
MONGODB_USERNAME=your_user
MONGODB_PASSWORD=your_password
MONGODB_HOST=projeto0.m5cm8mf.mongodb.net
MONGODB_DB=
MONGODB_APP_NAME=Projeto0
```

## Troubleshooting

### `querySrv ECONNREFUSED _mongodb._tcp....`

This error usually means your current DNS resolver is refusing SRV lookups (common when DNS is set to `127.0.0.1` via adblock/VPN/AV DNS).

Options:

1. Override DNS servers only for this app:

```env
MONGODB_DNS_SERVERS=1.1.1.1,8.8.8.8
```

2. Use a non-SRV connection string (without `mongodb+srv`) in `MONGODB_URI`.
   You can copy the "Standard connection string" from Atlas.
