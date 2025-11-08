import dbConnect from '../../../lib/dbConnect';
import Program from '../../../models/Program';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/[...nextauth]';

export default async function handler(req, res) {
  await dbConnect();

  if (req.method === 'GET') {
    const programs = await Program.find();
    return res.status(200).json(programs);
  }

  if (req.method === 'POST') {
    // hanya admin yang boleh menambah
    const session = await getServerSession(req, res, authOptions);
    if (!session || session.user.role !== 'admin') {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const { title, description, image, date } = req.body;
    const newProgram = new Program({ title, description, image, date });
    await newProgram.save();
    return res.status(201).json(newProgram);
  }

  res.status(405).end();
}
