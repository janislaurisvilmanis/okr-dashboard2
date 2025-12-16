import { LightningElement, track } from 'lwc';
import getObjectivesWithKeyResults from '@salesforce/apex/OKRController.getObjectivesWithKeyResults';
import createKeyResult from '@salesforce/apex/OKRController.createKeyResult';
import USER_ID from '@salesforce/user/Id';

export default class CreateKeyResult extends LightningElement {
    @track name = '';
    @track completedValue = 0;
    @track selectedObjectiveId = '';
    @track objectiveOptions = [];

    connectedCallback() {
        window.addEventListener('objectivecreated', this.refreshObjectives.bind(this));
        this.refreshObjectives();
    }

    refreshObjectives() {
        getObjectivesWithKeyResults({
            userId: USER_ID,
            year: new Date().getFullYear().toString()
        })
            .then(data => {
                this.objectiveOptions = data.map(obj => ({
                    label: obj.Name,
                    value: obj.Id
                }));
            })
            .catch(error => {
                console.error('Kļūda ielādējot objektīvus:', error);
            });
    }

    handleNameChange(event) {
        this.name = event.target.value;
    }

    handleObjectiveChange(event) {
        this.selectedObjectiveId = event.detail.value;
    }

    handleCompletedValueChange(event) {
        this.completedValue = event.target.value;
    }

    createKeyResult() {
        if (!this.name || !this.selectedObjectiveId) {
            alert('Lūdzu aizpildi visus obligātos laukus.');
            return;
        }

        createKeyResult({
            name: this.name,
            value: 0,
            completedValue: parseFloat(this.completedValue),
            type: 'number',
            objectiveId: this.selectedObjectiveId,
            ownerId: USER_ID
        })
            .then(() => {
                alert('Key Result veiksmīgi izveidots!');
                // Notīra laukus
                this.name = '';
                this.completedValue = 0;
                this.selectedObjectiveId = '';
            })
            .catch(error => {
                console.error('Kļūda izveidojot Key Result:', error);
                alert('Kļūda izveidojot Key Result');
            });
    }
}
