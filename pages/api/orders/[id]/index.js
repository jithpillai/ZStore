import { getServerAuthSession } from '../../../../utils/auth';
import Order from "../../../../models/Order";
import db from "../../../../utils/db";

const handler = async (req, res) => {
    const session = await getServerAuthSession(req, res);
    if (!session) {
        return res.status(401).send('Sigin Required!');
    }
    await db.connect();
    const order = await Order.findById(req.query.id);
    await db.disconnect();
    res.send(order);
}

export default handler;
