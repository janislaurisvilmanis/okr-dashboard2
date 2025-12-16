public with sharing class OKRController {

    @AuraEnabled
    public static void createObjective(String name, String year, Id ownerId) {
        Objective__c obj = new Objective__c(
            Name = name,
            Objective_Year__c = year,
            OwnerId = ownerId,
            Status__c = 'In progress'
        );
        insert obj;
    }

    @AuraEnabled(cacheable=true)
    public static List<Objective__c> getObjectivesWithKeyResults(Id userId, String year) {
        return [
            SELECT Id, Name, Objective_Year__c, Status__c,
                   (SELECT Id, Name, Value__c, Completed_Value__c, Type__c FROM Key_Results__r)
            FROM Objective__c
            WHERE OwnerId = :userId AND Objective_Year__c = :year
            ORDER BY Name
        ];
    }

    @AuraEnabled
    public static void createKeyResult(String name, Decimal value, Decimal completedValue, String type, Id objectiveId, Id ownerId) {
        Key_Result__c kr = new Key_Result__c(
            Name = name,
            Value__c = value,
            Completed_Value__c = completedValue,
            Type__c = type,
            Objective__c = objectiveId,
            OwnerId = ownerId
        );
        insert kr;
    }
}
