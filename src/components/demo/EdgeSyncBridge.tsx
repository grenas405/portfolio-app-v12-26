import { AnimatePresence, motion } from 'motion/react';
import { CloudLightning } from 'lucide-react';
import type { Copy } from '@i18n/en';

interface EdgeSyncBridgeProps {
  readonly copy: Copy['demo'];
  readonly pulseSeq: number;
  readonly latencyMs: number | null;
}

export function EdgeSyncBridge({ copy, pulseSeq, latencyMs }: EdgeSyncBridgeProps) {
  return (
    <div className="edge-bridge" aria-hidden="true">
      <div className="edge-track">
        <AnimatePresence>
          {pulseSeq > 0 && (
            <motion.span
              key={`pkt-in-${pulseSeq}`}
              className="edge-packet"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: [0, 1, 1, 0], scale: [0.7, 1.15, 1, 0.6] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
            />
          )}
        </AnimatePresence>
      </div>

      <motion.div
        className="edge-node"
        key={pulseSeq > 0 ? `node-${pulseSeq}` : 'node-idle'}
        initial={pulseSeq > 0 ? { scale: 0.96 } : false}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 450, damping: 24 }}
      >
        <CloudLightning size={20} className="edge-node-icon" />
        <strong>{copy.bridgeTitle}</strong>
        <span>{copy.bridgeSub}</span>
        <span className="edge-rtt">
          {latencyMs !== null ? `${copy.bridgeLatencyLabel}: ${latencyMs}ms` : copy.bridgeIdle}
        </span>
      </motion.div>

      <div className="edge-track">
        <AnimatePresence>
          {pulseSeq > 0 && (
            <motion.span
              key={`pkt-out-${pulseSeq}`}
              className="edge-packet"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: [0, 1, 1, 0], scale: [0.7, 1.15, 1, 0.6] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, delay: 0.14, ease: 'easeOut' }}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
