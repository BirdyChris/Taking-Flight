import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function IntakeActions({ showVentures = false, compact = false }) {
    return (
        <div className="intake-actions">
            {!compact && <p className="intake-prompt">
                Talk it through with Little Bird or complete the Q&amp;A in your own time.
                Keep a copy of your brief and ask Chris for a quote.
            </p>}
            <div className="intake-buttons">
                <button type="button" data-tf-chat aria-haspopup="dialog" className="intake-chat">
                    Talk it through <ArrowUpRight size={17} aria-hidden="true" />
                </button>
                <a href="/little-bird/index.html?view=qa" className="intake-qa">Fill in the Q&amp;A</a>
            </div>
            {showVentures && <Link className="intake-ventures" to="/ventures">Explore Ventures <span aria-hidden="true">→</span></Link>}
        </div>
    );
}
