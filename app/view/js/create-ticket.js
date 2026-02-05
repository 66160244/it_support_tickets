
        const token = localStorage.getItem('token');
        if (!token) window.location.href = 'login.html';

        const form = document.getElementById('createTicketForm');
        const subjectInput = document.getElementById('subject');
        const descriptionInput = document.getElementById('description');
        const subjectCounter = document.getElementById('subjectCounter');
        const descriptionCounter = document.getElementById('descriptionCounter');
        const errorAlert = document.getElementById('errorAlert');
        const successAlert = document.getElementById('successAlert');
        const submitBtn = document.getElementById('submitBtn');

        // Character counters
        function updateCounter(input, counter, max) {
            const len = input.value.length;
            counter.textContent = len;
            const counterDiv = counter.parentElement;
            counterDiv.classList.toggle('warning', len > max * 0.9);
        }
        subjectInput.addEventListener('input', () => updateCounter(subjectInput, subjectCounter, 100));
        descriptionInput.addEventListener('input', () => updateCounter(descriptionInput, descriptionCounter, 1000));

        // Alerts
        function showError(msg) {
            errorAlert.textContent = msg;
            errorAlert.classList.remove('d-none');
            successAlert.classList.add('d-none');
        }
        function showSuccess() {
            successAlert.classList.remove('d-none');
            errorAlert.classList.add('d-none');
        }

        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const subject = subjectInput.value.trim();
            const description = descriptionInput.value.trim();

            if (!subject || !description) return showError('Please fill in all required fields');

            try {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Creating...';

                const res = await fetch('http://54.146.193.175:3000/api/tickets', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ subject, description })
                });

                const data = await res.json();
                if (!res.ok) throw new Error(data.message || 'Failed to create ticket');

                showSuccess();
                setTimeout(() => (window.location.href = 'mytickets.html'), 3000);
            } catch (err) {
                showError(err.message);
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<i class="fas fa-plus-circle me-2"></i>Create Ticket';
            }
        });
