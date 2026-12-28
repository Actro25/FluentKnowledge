import LeftSideComponent from "../left-side/left-side";
import Text from "../../shared/text/text";
import { Plus } from 'lucide-react'
import ContentTypeButtons from "./content-type-buttons/content-type-buttons";
import Input from "../../shared/input/input";

import './learning-page.css'

function LearningPage() {
    return (
        <div className="learning-page-content">
            <LeftSideComponent>
                <div className="learning-page-header">
                    <Text size="lg" weight="bold">Material</Text>
                    <button type="button" className="new-button">
                        <Plus size={16} aria-hidden="true" color="var(--text-primary)" />
                        <Text size="xs" weight="bold">New</Text>
                    </button>
                </div>

                <div className="learning-page-filters">
                    <ContentTypeButtons/>
                    <Input placeholder="Search materials..."  />
                </div>
            </LeftSideComponent>
        </div>
    )
}

export default LearningPage;