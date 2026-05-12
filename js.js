 // ---------- MA'LUMOTLAR ----------
        const routesData = [
            { id: "andijon1_tp", from: "Andijon 1", to: "Qo'qon TP", departure: "09:00", arrival: "00:00", adultPrice: 15000, childPrice: 9000 },
            { id: "andijon1_sp", from: "Andijon 1", to: "Qo'qon SP", departure: "17:10", arrival: "19:00", adultPrice: 12000, childPrice: 7500 },
            { id: "urganch_nukus", from: "Urganch", to: "Nukus", departure: "16:50", arrival: "18:30", adultPrice: 40000, childPrice: 21500 },
            { id: "toshkent_bekobod", from: "Toshkent Janubiy", to: "Bekobod", departure: "01:30", arrival: "05:20", adultPrice: 12000, childPrice: 7500 }
        ];

        let currentRoute = routesData[0];
        let tickets = JSON.parse(localStorage.getItem('oty_tickets') || '[]');
        let adminMode = false;

        // Yordamchi funksiyalar
        function formatPrice(p) { return p.toLocaleString(); }
        function generateTicketId() { return 'OTY-' + Date.now() + '-' + Math.random().toString(36).substr(2, 6).toUpperCase(); }

        function saveTickets() { localStorage.setItem('oty_tickets', JSON.stringify(tickets)); }

        // Chipta yaratish
        function createTicket(formData) {
            const total = (formData.adults * currentRoute.adultPrice) + (formData.children * currentRoute.childPrice);
            const ticket = {
                id: generateTicketId(),
                ...formData,
                route: { ...currentRoute },
                totalPrice: total,
                createdAt: new Date().toISOString()
            };
            tickets.unshift(ticket);
            saveTickets();
            return ticket;
        }

        // Chiptani ekranga chiqarish
        function renderTicket(ticket) {
            const container = document.getElementById('ticketPaper');
            container.innerHTML = `
                <div class="ticket-header">
                    <h3> O'ZBEKISTON TEMIR YO'LLARI</h3>
                    <p>ELEKTRON CHIPTA</p>
                    <small>${ticket.id}</small>
                </div>
                <div class="ticket-body">
                    <div class="ticket-info">
                        <div class="ticket-row"><span>Yo'nalish:</span><strong>${ticket.route.from} → ${ticket.route.to}</strong></div>
                        <div class="ticket-row"><span>Jo'nash:</span><strong>${ticket.route.departure}</strong></div>
                        <div class="ticket-row"><span>Kelish:</span><strong>${ticket.route.arrival}</strong></div>
                        <div class="ticket-row"><span>Kattalar:</span><strong>${ticket.adults} × ${formatPrice(ticket.route.adultPrice)} so'm</strong></div>
                        <div class="ticket-row"><span>Bolalar:</span><strong>${ticket.children} × ${formatPrice(ticket.route.childPrice)} so'm</strong></div>
                        <div class="ticket-row"><span>Yo'lovchi:</span><strong>${ticket.fullName}</strong></div>
                        <div class="ticket-row"><span>Passport:</span><strong>${ticket.passport}</strong></div>
                        ${ticket.phone ? `<div class="ticket-row"><span>Telefon:</span><strong>${ticket.phone}</strong></div>` : ''}
                        <div class="ticket-row"><span>Sana:</span><strong>${new Date(ticket.createdAt).toLocaleString()}</strong></div>
                    </div>
                    <div class="ticket-qr" id="qrCodeContainer"></div>
                </div>
                <div class="ticket-footer">
                    <div style="font-size:1.2rem; font-weight:bold; color:#10b981;">JAMI: ${formatPrice(ticket.totalPrice)} so'm</div>
                    <small>Ushbu chipta faqat belgilangan vaqtda amal qiladi</small>
                </div>
            `;
            // QR kod yaratish
            new QRCode(document.getElementById("qrCodeContainer"), {
                text: JSON.stringify({ id: ticket.id, passport: ticket.passport, route: ticket.route.from }),
                width: 120,
                height: 120
            });
            document.getElementById('ticketDisplay').style.display = 'block';
            document.querySelector('.booking-form-card')?.scrollIntoView({ behavior: 'smooth' });
        }

        // UI yangilash
        function updateRouteInfo() {
            document.getElementById('selectedRouteName').innerText = `${currentRoute.from} → ${currentRoute.to}`;
            document.getElementById('routeDetails').innerHTML = `
                <div style="display:flex; justify-content:space-between; flex-wrap:wrap;">
                    <span> Jo'nash: <strong>${currentRoute.departure}</strong> → Kelish: <strong>${currentRoute.arrival}</strong></span>
                    <span> ${formatPrice(currentRoute.adultPrice)} so'm |  ${formatPrice(currentRoute.childPrice)} so'm</span>
                </div>
            `;
            updatePricePreview();
        }

        function updatePricePreview() {
            const adults = parseInt(document.getElementById('adults').value) || 0;
            const children = parseInt(document.getElementById('children').value) || 0;
            const total = (adults * currentRoute.adultPrice) + (children * currentRoute.childPrice);
            document.getElementById('pricePreview').innerHTML = `Jami: ${formatPrice(total)} so'm`;
        }

        function renderRoutesList(filter = '') {
            const filtered = routesData.filter(r => r.from.toLowerCase().includes(filter.toLowerCase()) || r.to.toLowerCase().includes(filter.toLowerCase()));
            const container = document.getElementById('routesList');
            container.innerHTML = filtered.map(route => `
                <div class="route-item ${currentRoute.id === route.id ? 'active' : ''}" data-id="${route.id}">
                    <div class="route-title">${route.from} → ${route.to}</div>
                    <div style="font-size:0.8rem;"> ${route.departure} → ${route.arrival}</div>
                    <div class="route-prices">
                        <span> kattalar ${formatPrice(route.adultPrice)}</span>
                        <span> bolalar ${formatPrice(route.childPrice)}</span>
                    </div>
                </div>
            `).join('');
            document.querySelectorAll('.route-item').forEach(el => {
                el.addEventListener('click', () => {
                    const id = el.dataset.id;
                    currentRoute = routesData.find(r => r.id === id);
                    renderRoutesList();
                    updateRouteInfo();
                });
            });
        }

        function updateAdminPanel() {
            const total = tickets.length;
            const revenue = tickets.reduce((sum, t) => sum + t.totalPrice, 0);
            const today = new Date().toDateString();
            const todayCount = tickets.filter(t => new Date(t.createdAt).toDateString() === today).length;
            document.getElementById('totalTickets').innerText = total;
            document.getElementById('totalRevenue').innerText = formatPrice(revenue) + ' so\'m';
            document.getElementById('todayTickets').innerText = todayCount;
            const listDiv = document.getElementById('adminTicketsList');
            listDiv.innerHTML = tickets.slice(0, 10).map(t => `
                <div style="background:var(--bg-primary); padding:0.75rem; border-radius:0.5rem; margin-bottom:0.5rem;">
                    <strong>${t.id}</strong> - ${t.fullName} - ${formatPrice(t.totalPrice)} so'm<br>
                    <small>${new Date(t.createdAt).toLocaleString()}</small>
                </div>
            `).join('');
        }

        function toggleAdmin() {
            adminMode = !adminMode;
            document.getElementById('adminPanel').style.display = adminMode ? 'block' : 'none';
            if (adminMode) updateAdminPanel();
        }

        function resetBooking() {
            document.getElementById('ticketDisplay').style.display = 'none';
            document.getElementById('bookingForm').reset();
            document.getElementById('adults').value = '1';
            document.getElementById('children').value = '0';
            updatePricePreview();
        }

        // Event listeners
        document.getElementById('bookingForm').addEventListener('submit', (e) => {
            e.preventDefault();
            const fullName = document.getElementById('fullName').value.trim();
            const passport = document.getElementById('passport').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const adults = parseInt(document.getElementById('adults').value) || 0;
            const children = parseInt(document.getElementById('children').value) || 0;
            if (!fullName || !passport) { alert('F.I.SH va passport majburiy!'); return; }
            if (adults === 0 && children === 0) { alert('Kamida 1 yo\'lovchi!'); return; }
            const ticket = createTicket({ fullName, passport, phone, adults, children });
            renderTicket(ticket);
            if (adminMode) updateAdminPanel();
        });

        document.getElementById('newTicketBtn').addEventListener('click', resetBooking);
        document.getElementById('printTicket').addEventListener('click', () => window.print());
        document.getElementById('downloadPDF').addEventListener('click', () => {
            html2canvas(document.getElementById('ticketPaper')).then(canvas => {
                const link = document.createElement('a');
                link.download = 'chipta.png';
                link.href = canvas.toDataURL();
                link.click();
            });
        });
        document.getElementById('searchInput').addEventListener('input', (e) => renderRoutesList(e.target.value));
        document.getElementById('adminBtn').addEventListener('click', toggleAdmin);
        document.getElementById('adults').addEventListener('input', updatePricePreview);
        document.getElementById('children').addEventListener('input', updatePricePreview);

        // Dark mode
        const themeToggle = document.getElementById('themeToggle');
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.body.setAttribute('data-theme', savedTheme);
        themeToggle.innerText = savedTheme === 'light' ? 'Dark' : 'Light';
        themeToggle.addEventListener('click', () => {
            const current = document.body.getAttribute('data-theme');
            const newTheme = current === 'light' ? 'dark' : 'light';
            document.body.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            themeToggle.innerText = newTheme === 'light' ? 'Dark' : 'Light';
        });

        // Boshlash
        renderRoutesList();
        updateRouteInfo();