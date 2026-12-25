import { motion } from 'framer-motion';

const Spinner = () => (
    <motion.span
        className='block size-4 rounded-full border-2 border-white border-t-transparent'
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }}
    />
)

export default Spinner;
