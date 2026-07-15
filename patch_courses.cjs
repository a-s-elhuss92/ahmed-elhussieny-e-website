const fs = require('fs');
let content = fs.readFileSync('src/components/Courses.tsx', 'utf8');

const effectPatch = `
  useEffect(() => {
    // Check for payment success
    const urlParams = new URLSearchParams(window.location.search);
    const paymentSuccess = urlParams.get('payment_success');
    const courseId = urlParams.get('courseId');
    const paymentCanceled = urlParams.get('payment_canceled');

    if (paymentSuccess && courseId && user) {
      // Create paid order
      const orderId = 'order_card_' + Date.now();
      setDoc(doc(db, "orders", orderId), {
        uid: user.uid,
        courseId: courseId,
        amount: 0, // In a real app, verify with server
        status: "paid",
        paymentMethod: "card",
        createdAt: Date.now()
      }).then(() => {
        alert(isRtl ? "تم الدفع بنجاح! شكراً لشرائك الكورس." : "Payment successful! Thank you for purchasing the course.");
        // Clear params
        window.history.replaceState({}, document.title, window.location.pathname);
      }).catch(err => {
        console.error("Failed to save order:", err);
      });
    } else if (paymentCanceled) {
      alert(isRtl ? "تم إلغاء عملية الدفع." : "Payment was canceled.");
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, [user, isRtl]);
`;

content = content.replace('const [orders, setOrders] = useState<any[]>([]);', 'const [orders, setOrders] = useState<any[]>([]);\n' + effectPatch);
fs.writeFileSync('src/components/Courses.tsx', content);
