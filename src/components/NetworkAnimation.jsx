import { motion } from "framer-motion";

import {
  FaReact,
  FaJava,
  FaDocker,
  FaNodeJs,
} from "react-icons/fa";

import {
  SiEthereum,
  SiSolidity,
  SiMongodb,
  SiSpringboot,
} from "react-icons/si";

import { FaWallet } from "react-icons/fa";

const nodes = [
  {
    icon: <FaWallet />,
    className: "node metamask",
    top: "10%",
    left: "50%",
    delay: 0,
},
  {
    icon: <FaReact />,
    className: "node react",
    top: "30%",
    left: "84%",
    delay: .3,
  },
  {
    icon: <SiSpringboot />,
    className: "node spring",
    top: "72%",
    left: "84%",
    delay: .6,
  },
  {
    icon: <FaDocker />,
    className: "node docker",
    top: "90%",
    left: "50%",
    delay: .9,
  },
  {
    icon: <SiMongodb />,
    className: "node mongo",
    top: "72%",
    left: "16%",
    delay: 1.2,
  },
  {
    icon: <FaJava />,
    className: "node java",
    top: "30%",
    left: "16%",
    delay: 1.5,
  },
  {
    icon: <SiSolidity />,
    className: "node solidity",
    top: "18%",
    left: "74%",
    delay: 1.8,
  },
  {
    icon: <FaNodeJs />,
    className: "node nodejs",
    top: "82%",
    left: "26%",
    delay: 2.1,
  },
];

export default function NetworkAnimation() {
  return (
    <div className="network">

      {/* SVG CONNECTIONS */}

      <svg
        className="network-lines"
        viewBox="0 0 500 500"
      >
        <line x1="250" y1="250" x2="250" y2="70" />

        <line x1="250" y1="250" x2="405" y2="150" />

        <line x1="250" y1="250" x2="405" y2="360" />

        <line x1="250" y1="250" x2="250" y2="430" />

        <line x1="250" y1="250" x2="95" y2="360" />

        <line x1="250" y1="250" x2="95" y2="150" />

        <line x1="250" y1="250" x2="350" y2="95" />

        <line x1="250" y1="250" x2="145" y2="405" />
      </svg>

      {/* CENTER */}

      <motion.div
        className="center-node"
        animate={{
          scale: [1, 1.08, 1],
          rotate: [0, 8, -8, 0],
        }}
        transition={{
          repeat: Infinity,
          duration: 5,
        }}
      >
        <SiEthereum />
      </motion.div>

      {/* OUTER NODES */}

      {nodes.map((node, index) => (
        <motion.div
          key={index}
          className={node.className}
          style={{
            top: node.top,
            left: node.left,
          }}
          initial={{
            opacity: 0,
            scale: 0,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: [0, -12, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            delay: node.delay,
          }}
        >
          {node.icon}
        </motion.div>
      ))}

      {/* ROTATING RING */}

      <motion.div
        className="orbit-ring"
        animate={{
          rotate: 360,
        }}
        transition={{
          repeat: Infinity,
          duration: 25,
          ease: "linear",
        }}
      />

      <motion.div
        className="orbit-ring second"
        animate={{
          rotate: -360,
        }}
        transition={{
          repeat: Infinity,
          duration: 35,
          ease: "linear",
        }}
      />

    </div>
  );
}