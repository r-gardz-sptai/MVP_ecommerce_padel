import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Instagram } from 'lucide-react';

const instagramPosts = [
  {
    id: '1',
    image: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400',
    likes: 2345,
    comments: 89,
    username: '@padel_pro',
  },
  {
    id: '2',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400',
    likes: 1876,
    comments: 56,
    username: '@court_queen',
  },
  {
    id: '3',
    image: 'https://images.unsplash.com/photo-1518310383802-640c2de311b2?w=400',
    likes: 3210,
    comments: 124,
    username: '@padel_nation',
  },
  {
    id: '4',
    image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=400',
    likes: 1543,
    comments: 67,
    username: '@elite_player',
  },
  {
    id: '5',
    image: 'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=400',
    likes: 2890,
    comments: 98,
    username: '@padel_style',
  },
  {
    id: '6',
    image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=400',
    likes: 1987,
    comments: 45,
    username: '@match_day',
  },
];

export const InstagramGallery = () => {
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <Instagram className="w-8 h-8 text-primary" />
            <h2 className="font-display text-4xl lg:text-6xl">@PADELECOMMERCE</h2>
          </div>
          <p className="text-muted-foreground text-lg">
            Únete a la comunidad. Comparte tu estilo con #PadelEcommerce
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {instagramPosts.map((post, index) => (
            <InstagramPost key={post.id} post={post} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

const InstagramPost = ({
  post,
  index,
}: {
  post: (typeof instagramPosts)[0];
  index: number;
}) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.a
      href="https://instagram.com"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="relative aspect-square overflow-hidden rounded-lg group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <img
        src={post.image}
        alt="Instagram post"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        className="absolute inset-0 bg-foreground/70 flex flex-col items-center justify-center gap-2"
      >
        <div className="flex items-center gap-4 text-background">
          <div className="flex items-center gap-1">
            <Heart className="w-5 h-5 fill-current" />
            <span className="font-medium">{post.likes}</span>
          </div>
          <div className="flex items-center gap-1">
            <MessageCircle className="w-5 h-5" />
            <span className="font-medium">{post.comments}</span>
          </div>
        </div>
        <span className="text-background/80 text-sm">{post.username}</span>
      </motion.div>
    </motion.a>
  );
};
