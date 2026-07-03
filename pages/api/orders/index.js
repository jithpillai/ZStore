import { getServerAuthSession } from '../../../utils/auth';
import Order from '../../../models/Order';
import db from '../../../utils/db';

const handler = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).send({ message: 'Method not allowed' });
  }

  const session = await getServerAuthSession(req, res);
  if (!session) {
    return res.status(401).send('signin required');
  }

  if (!Array.isArray(req.body.orderItems) || req.body.orderItems.length === 0) {
    return res.status(400).send({ message: 'Order items are required' });
  }

  const { user } = session;
  await db.connect();
  const newOrder = new Order({
    ...req.body,
    user: user._id,
  });

  const order = await newOrder.save();
  res.status(201).send(order);
};
export default handler;
