import { getServerAuthSession } from '../../../../utils/auth';
import Order from '../../../../models/Order';
import db from '../../../../utils/db';

const handler = async (req, res) => {
  const session = await getServerAuthSession(req, res);
  if (!session) {
    return res.status(401).send('Error: signin required');
  }

  await db.connect();
  const order = await Order.findById(req.query.id);
  if (order) {
    if (order.user.toString() !== session.user._id && !session.user.isAdmin) {
      return res.status(403).send({ message: 'You cannot pay for this order' });
    }
    if (order.isPaid) {
      return res.status(400).send({ message: 'Error: order is already paid' });
    }
    const paymentId = req.body.razorpay_payment_id;
    if (!paymentId) {
      return res.status(400).send({ message: 'Razorpay payment id is required' });
    }
    order.isPaid = true;
    order.paidAt = Date.now();
    order.paymentResult = {
      id: paymentId,
      status: 'completed',
      email_address: session.user.email,
    };
    const paidOrder = await order.save();
    await db.disconnect();
    res.send({ message: 'order paid successfully', order: paidOrder });
  } else {
    await db.disconnect();
    res.status(404).send({ message: 'Error: order not found' });
  }
};

export default handler;
